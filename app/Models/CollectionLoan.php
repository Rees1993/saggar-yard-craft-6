<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['object_title', 'lender', 'due_date'])]
class CollectionLoan extends Model {}
