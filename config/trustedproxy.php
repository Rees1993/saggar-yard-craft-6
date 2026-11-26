<?php

return [
    // Comma-separated load balancer addresses/CIDRs. Empty trusts no proxies.
    // Use * only when all requests must pass through a trusted load balancer.
    'proxies' => trim((string) env('TRUSTED_PROXIES', '')),
];
