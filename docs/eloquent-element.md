# Collection loans: Eloquent managed in Craft

`App\Models\CollectionLoan` is a plain Laravel model with `object_title`, `lender`
and `due_date`. The example represents fictional museum-to-museum collection
loans; it has no personal contact details or public submission flow.

`App\Elements\CollectionLoan` extends Craft 6's native `EloquentElement`, selecting
the model, its display label and the three CP validation rules. Registration uses
`EloquentElements::register()` in `AppServiceProvider`; Craft supplies the list,
editor, navigation, permissions, generated field layout, search and synchronization
observers. There are no custom CP controllers or views.

Apply the Laravel migration with `ddev artisan migrate`, then open
`/admin/collection-loans`. The initial list is empty. Add a fictional loan in the
native editor, or create one with Eloquent in Tinker. The generated native text
fields accept a due date such as `2027-03-01`. The CP validates required title,
lender and date before the native bridge saves the model. The date stays a plain
ISO date string, allowing malformed editor input to reach native validation. As with ordinary Laravel
models, direct Eloquent writes should be validated by their caller; Craft's native
model observers synchronize without revalidating the application write.

Saving a model creates/updates its linked Craft element. Saving the canonical
element writes back to the same model row. Craft manages links in its own
`elements_models` table; the application's table contains only Laravel columns.
No public URL, GraphQL type, custom API or relation field is added. Default native
trash behavior retains a model without soft deletes; permanently deleting its
linked element deletes the model too. Use the usual CP confirmation for deletion.

For models imported with query-builder bulk writes (which bypass Eloquent events),
Craft's native `craft:eloquent-elements:sync` command can synchronize existing rows; inspect
`ddev artisan help craft:eloquent-elements:sync` for the installed beta's options before use.

`CollectionLoanTest` runs a real database fixture inside a transaction and rolls
it back in `finally`. It verifies model creation/update, element creation/update,
CP route registration, validation and the absence of a public URL. No sample rows
are retained, and seeded CMS entries are untouched.

The installed beta's `Element/Eloquent/EloquentElement.php`, `EloquentElements.php`
and `ModelSync.php` define the current bridge contract. See also the official
[Craft 6 models documentation](https://craftcms.com/docs/6.x/extend/models.html)
and [registry documentation](https://craftcms.com/docs/6.x/extend/registries.html).
