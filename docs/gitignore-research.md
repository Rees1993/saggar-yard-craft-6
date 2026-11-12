# Git ignore research — Laravel 13 + Craft CMS 6

Verified 2026-11-12 against official documentation, the Laravel 13 application skeleton, and the installed Craft **6.0.0-beta.1** source. Craft's lockfile pins source commit `05ce9b81be3704fb27da3a5a6670accfa49ec9a9`. Recommendations below apply to this application, including its `headless/` TanStack Start package.

## Recommended policy

| Area | Recommendation and evidence |
| --- | --- |
| Laravel baseline | Preserve the existing Laravel exclusions. The current first-party 13.x skeleton additionally excludes `/public/fonts-manifest.dev.json`; add that generated development artifact. [Laravel skeleton](https://github.com/laravel/laravel/blob/13.x/.gitignore) |
| Environment files | Ignore `.env` and `.env.*` at every directory depth, with explicit exceptions for `.env.example` and `.env.*.example`. This also protects `headless/.env.local`, staging variants and backups while keeping sanitized setup templates. Laravel documents environment-specific files and recommends committing placeholder examples. This broader pattern is a project recommendation; the stock skeleton only names selected variants. [Laravel configuration](https://laravel.com/docs/13.x/configuration#environment-configuration) |
| Encrypted environments | Laravel supports committing encrypted environment files. A broad `.env.*` rule also ignores these; add precise exceptions only if this project adopts that workflow. Never add exceptions that expose plaintext production configuration. [Laravel environment encryption](https://laravel.com/docs/13.x/configuration#encrypting-environment-files) |
| Headless dependencies and output | Keep `headless/.gitignore`: it already excludes `node_modules`, `.output`, `.tanstack`, `.nitro`, `dist`, and `.env`. The root `/node_modules` rule applies only at the root; the nested file provides package coverage. Do not ignore the whole `headless/` directory: its source, manifest, lockfile, Vite configuration and environment template belong in this application's repository. [Git pattern rules](https://git-scm.com/docs/gitignore), local `headless/.gitignore` and `headless/vite.config.ts` |
| Craft project YAML | Commit `config/craft/project/**`. Craft project config intentionally propagates schema and settings through version control. Craft 5 docs show `config/project`, but Craft 6 `Support/Path.php` resolves Craft's config root to Laravel's `config/craft`, and `ProjectConfig.php` defaults the folder name to `project`. Keep environment-specific secrets in variables rather than YAML values. [Project config concept and secret handling (5.x)](https://craftcms.com/docs/5.x/system/project-config.html), [installed-version path implementation](https://github.com/craftcms/cms/blob/05ce9b81be3704fb27da3a5a6670accfa49ec9a9/src/Support/Path.php), [project config implementation](https://github.com/craftcms/cms/blob/05ce9b81be3704fb27da3a5a6670accfa49ec9a9/src/ProjectConfig/ProjectConfig.php) |
| Craft license | Add `/config/craft/license.key`. Craft 6 defaults to this path and can create the file at runtime. This is a project choice to keep the site license out of source control; account for a custom `CRAFT_LICENSE_KEY_PATH` separately if introduced. [Craft 6 license implementation](https://github.com/craftcms/cms/blob/05ce9b81be3704fb27da3a5a6670accfa49ec9a9/src/License/License.php) |
| Published Craft assets | Keep `/public/vendor/craft` excluded. Craft 6's provider publishes its bundled build, legacy assets and icons there. This is verified in 6.x source rather than inferred from Craft 5's directory layout. [Craft 6 AppServiceProvider](https://github.com/craftcms/cms/blob/05ce9b81be3704fb27da3a5a6670accfa49ec9a9/src/Providers/AppServiceProvider.php) |
| Public resources and uploads | Keep `public/cpresources/.gitignore` and the nested storage ignore files. They exclude generated files while preserving their placeholder ignore files. Existing `/public/build`, `/public/hot`, `/public/storage` and storage rules cover generated bundles, the dev-server marker, the storage link and uploaded/seeded files. Track authored public files such as `favicon.ico` and `robots.txt`; do not ignore all of `public/`. Evidence: local `.gitignore`, `public/cpresources/.gitignore`, `storage/**/.gitignore` and `config/filesystems.php`; [Laravel skeleton](https://github.com/laravel/laravel/blob/13.x/.gitignore). |
| Dependency locks | Commit `composer.lock`, root `package-lock.json` and `headless/package-lock.json`. Ignore installed dependencies, preserving reproducible installations through the lockfiles. [Composer guidance](https://getcomposer.org/doc/01-basic-usage.md#commit-your-composer-lock-file-to-version-control), [npm package-lock documentation](https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/) |
| DDEV | Commit shared `.ddev/config.yaml`, commands and the custom `.ddev/nginx_full/headless.conf`. Preserve DDEV's generated `.ddev/.gitignore`, which excludes itself, generated configurations, snapshots, certificates and local overrides. Do not ignore the entire `.ddev/` directory or every `config.*.yaml`: shared overrides can be intentional. [DDEV configuration customization](https://docs.ddev.com/en/stable/users/extend/customization-extendibility/#extending-configyaml-with-custom-configyaml-files), local `.ddev/.gitignore` |

## Minimal root changes

Replace the individual `.env.backup` and `.env.production` exclusions with a general environment policy, preserving `.env`:

```gitignore
.env
.env.*
!.env.example
!.env.*.example
```

Add these precise generated/private paths:

```gitignore
/config/craft/license.key
/public/fonts-manifest.dev.json
```

The existing nested ignore files already cover the headless build outputs, CP resources, framework caches, storage uploads, and DDEV generated files. Explicit root duplicates are optional for readability, not required for correct exclusion. Git evaluates nested `.gitignore` files relative to their directory. [Git documentation](https://git-scm.com/docs/gitignore)

## Version caveat

Craft 6 is prerelease software and its documentation warns that pages may still point to older versions. Paths above were verified against the installed beta source, not copied from a Craft 5 application template. No complete Craft 6 application `.gitignore` was verified from an official Craft skeleton; the relevant baseline is this Laravel application plus Craft's actual published/runtime paths. [Craft 6 upgrade documentation](https://craftcms.com/docs/6.x/upgrade.html)
