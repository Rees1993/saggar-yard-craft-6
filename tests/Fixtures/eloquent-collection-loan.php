<?php

use App\Elements\CollectionLoan as LoanElement;
use App\Models\CollectionLoan;
use CraftCms\Cms\Element\Elements;
use CraftCms\Cms\Element\Eloquent\EloquentElements;
use Illuminate\Contracts\Console\Kernel;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Route;

require __DIR__.'/../../vendor/autoload.php';
$app = require __DIR__.'/../../bootstrap/app.php';
$app->make(Kernel::class)->bootstrap();

$initialCount = CollectionLoan::count();
DB::beginTransaction();
try {
    $model = CollectionLoan::create(['object_title' => 'Fictional stoneware bowl', 'lender' => 'Imaginary Museum', 'due_date' => '2027-03-01']);
    $element = LoanElement::findForModel($model);
    $results = [
        'registered' => in_array(LoanElement::class, app(EloquentElements::class)->types(), true),
        'modelCreatesElement' => $element !== null,
        'modelAttributes' => $element ? [$element->object_title, $element->lender, $element->due_date] : null,
        'label' => $element?->getUiLabel(),
        'cpUrl' => $element?->getCpEditUrl(),
        'publicUrl' => $element?->getUrl(),
        'nativeRoutes' => array_map(fn ($suffix) => Route::has('craft.cp.elements.collection-loan.'.$suffix), ['index', 'new', 'edit']),
    ];
    $model->update(['lender' => 'Another Imaginary Museum']);
    $results['modelUpdate'] = LoanElement::findForModel($model)->lender;

    $element = LoanElement::findForModel($model);
    $element->object_title = 'Updated fictional bowl';
    $element->due_date = '2027-04-12';
    $results['elementSaved'] = app(Elements::class)->saveElement($element);
    $model->refresh();
    $results['elementUpdatesModel'] = [$model->object_title, $model->due_date];

    $new = new LoanElement;
    $new->setAttributesFromRequest(['object_title' => 'A second fictional loan', 'lender' => 'Fictional Collection', 'due_date' => '2027-05-01']);
    $results['elementCreated'] = app(Elements::class)->saveElement($new);
    $results['createdModel'] = $new->getModel()->exists && CollectionLoan::find($new->getModel()->getKey())?->object_title === 'A second fictional loan';

    $invalid = new LoanElement;
    $invalid->lender = 'Fictional Collection';
    $invalid->due_date = '2027-05-01';
    $results['invalidSaved'] = app(Elements::class)->saveElement($invalid);
    $results['invalidErrors'] = $invalid->errors()->keys();
    $invalid->due_date = 'not-a-date';
    $results['invalidDateSaved'] = app(Elements::class)->saveElement($invalid);
    $results['invalidDateErrors'] = $invalid->errors()->keys();
} finally {
    DB::rollBack();
}

$results['rowCountRestored'] = CollectionLoan::count() === $initialCount;
echo json_encode($results, JSON_THROW_ON_ERROR);
