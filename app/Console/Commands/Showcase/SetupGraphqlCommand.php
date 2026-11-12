<?php

namespace App\Console\Commands\Showcase;

use CraftCms\Cms\Gql\Data\GqlSchema;
use CraftCms\Cms\Gql\Data\GqlToken;
use CraftCms\Cms\Gql\Gql;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\File;

/**
 * Creates (or refreshes) a read-only "Headless" GraphQL schema covering every query
 * component, plus a token for the TanStack Start app, and writes it to headless/.env.
 *
 * The schema lives in project config; the token is stored in the database, so run
 * this once per environment. Re-run after adding sections/volumes to widen the scope.
 */
class SetupGraphqlCommand extends Command
{
    protected $signature = 'showcase:graphql {--rotate : Replace the existing token}';

    protected $description = 'Create the read-only Headless GraphQL schema + token for the headless renderer.';

    private const SCHEMA_NAME = 'Headless (read-only)';

    private const TOKEN_NAME = 'Headless renderer';

    public function handle(Gql $gql): int
    {
        $scope = $this->queryScope($gql->getAllSchemaComponents()['queries']);

        $schema = collect($gql->getSchemas())->firstWhere('name', self::SCHEMA_NAME) ?? new GqlSchema(['name' => self::SCHEMA_NAME]);
        $schema->scope = $scope;

        if (! $gql->saveSchema($schema)) {
            $this->error('Couldn\'t save schema: '.json_encode($schema->errors()->toArray()));

            return self::FAILURE;
        }
        $this->info(sprintf('Schema “%s” saved with %d read-only scopes.', self::SCHEMA_NAME, count($scope)));

        $token = $gql->getTokenByName(self::TOKEN_NAME);

        if ($token && ! $this->option('rotate')) {
            $this->line('Token exists (use --rotate to replace it).');
            $this->writeEnv($token->accessToken);

            return self::SUCCESS;
        }

        if ($token) {
            $gql->deleteTokenById($token->id);
        }

        $token = new GqlToken([
            'name' => self::TOKEN_NAME,
            'schemaId' => $schema->id,
            'accessToken' => $gql->generateToken(),
            'enabled' => true,
        ]);

        if (! $gql->saveToken($token)) {
            $this->error('Couldn\'t save token: '.json_encode($token->errors()->toArray()));

            return self::FAILURE;
        }

        $this->info('Token created.');
        $this->writeEnv($token->accessToken);

        return self::SUCCESS;
    }

    /**
     * Every query component (recursively), never mutations.
     *
     * @param  array<string, array<string, mixed>>  $groups
     * @return list<string>
     */
    private function queryScope(array $groups): array
    {
        $scope = [];
        $collect = function (array $components) use (&$collect, &$scope): void {
            foreach ($components as $key => $config) {
                $scope[] = $key;
                if (isset($config['nested'])) {
                    $collect($config['nested']);
                }
            }
        };
        array_map($collect, $groups);

        // Public content only: never expose user accounts/groups to the headless app.
        return array_values(array_unique(array_filter($scope, fn (string $s): bool => ! str_starts_with($s, 'usergroups'))));
    }

    private function writeEnv(string $accessToken): void
    {
        $path = base_path('headless/.env');
        if (! File::exists($path)) {
            $this->warn('headless/.env not found — set GRAPHQL_TOKEN there yourself.');

            return;
        }

        $env = File::get($path);
        $env = preg_match('/^GRAPHQL_TOKEN=.*$/m', $env)
            ? preg_replace('/^GRAPHQL_TOKEN=.*$/m', 'GRAPHQL_TOKEN="'.$accessToken.'"', $env)
            : rtrim($env)."\nGRAPHQL_TOKEN=\"$accessToken\"\n";
        File::put($path, $env);

        $this->line('Wrote GRAPHQL_TOKEN to headless/.env (not committed).');
    }
}
