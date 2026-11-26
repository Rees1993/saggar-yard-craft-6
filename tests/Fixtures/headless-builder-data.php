<?php

use CraftCms\Cms\Entry\Elements\Entry;
use CraftCms\Cms\Gql\ArgumentManager;
use CraftCms\Cms\Gql\ElementQueryConditionBuilder;
use CraftCms\Cms\Gql\Gql;
use GraphQL\GraphQL;
use GraphQL\Type\Definition\ObjectType;
use GraphQL\Type\Schema;

/** Resolve an in-memory Matrix through the real schema without saving seeded content. */
function headlessBuilderData(Entry $entry): array
{
    $gql = app(Gql::class);
    $schema = $gql->getSchemaById($gql->getTokenByName('Headless renderer')->schemaId);
    $native = $gql->getSchemaDef($schema, true);
    $fields = $native->getQueryType()->getFields();
    $fields['entry'] = [...$fields['entry']->config, 'resolve' => fn () => $entry];
    $config = clone $native->getConfig();
    $config->setQuery(new ObjectType(['name' => 'FixtureQuery', 'fields' => $fields]));
    $result = GraphQL::executeQuery(new Schema($config), file_get_contents(base_path('headless/src/gql/queries.graphql')), contextValue: [
        'conditionBuilder' => new ElementQueryConditionBuilder,
        'argumentManager' => new ArgumentManager,
    ], variableValues: ['uri' => [$entry->uri]], operationName: 'Page')->toArray();
    if (isset($result['errors'])) {
        throw new RuntimeException(json_encode($result['errors']));
    }

    return $result['data']['entry'];
}
