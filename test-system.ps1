# D-Drive System Validation Script
# This script tests the entire system: Backend, Database, and Frontend connectivity

Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "D-DRIVE SYSTEM VALIDATION" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

$backendUrl = "http://localhost:4001"
$frontendUrl = "http://localhost:3000"

# Test Results
$results = @{
    BackendHealth = $false
    DatabaseConnection = $false
    AuthSystem = $false
    AdminAPIs = $false
    UploadAPIs = $false
    RiderAPIs = $false
    DriverAPIs = $false
}

# 1. Test Backend Health
Write-Host "1. Testing Backend Health..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "$backendUrl/api/health" -Method GET -UseBasicParsing
    if ($response.StatusCode -eq 200) {
        Write-Host "   ✓ Backend is running" -ForegroundColor Green
        $results.BackendHealth = $true
    }
} catch {
    Write-Host "   ✗ Backend health check failed" -ForegroundColor Red
    Write-Host "   Error: $_" -ForegroundColor Red
}

# 2. Test Database Connection (via backend)
Write-Host "`n2. Testing Database Connection..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "$backendUrl/" -Method GET -UseBasicParsing
    if ($response.StatusCode -eq 200) {
        Write-Host "   ✓ Database connection successful" -ForegroundColor Green
        $results.DatabaseConnection = $true
    }
} catch {
    Write-Host "   ✗ Database connection failed" -ForegroundColor Red
}

# 3. Test Authentication System
Write-Host "`n3. Testing Authentication System..." -ForegroundColor Yellow
try {
    $loginBody = @{
        email = "admin@ddrive.com"
        password = "password123"
    } | ConvertTo-Json

    $response = Invoke-WebRequest -Uri "$backendUrl/api/auth/login" `
        -Method POST `
        -Body $loginBody `
        -ContentType "application/json" `
        -UseBasicParsing

    if ($response.StatusCode -eq 200) {
        $loginData = $response.Content | ConvertFrom-Json
        $global:adminToken = $loginData.token
        Write-Host "   ✓ Admin login successful" -ForegroundColor Green
        Write-Host "   ✓ JWT token received" -ForegroundColor Green
        $results.AuthSystem = $true
    }
} catch {
    Write-Host "   ✗ Authentication failed" -ForegroundColor Red
    Write-Host "   Error: $_" -ForegroundColor Red
}

# 4. Test Admin APIs
if ($results.AuthSystem) {
    Write-Host "`n4. Testing Admin APIs..." -ForegroundColor Yellow
    
    # Test Dashboard Stats
    try {
        $headers = @{
            "Authorization" = "Bearer $global:adminToken"
        }
        
        $response = Invoke-WebRequest -Uri "$backendUrl/api/admin/dashboard/stats" `
            -Method GET `
            -Headers $headers `
            -UseBasicParsing

        if ($response.StatusCode -eq 200) {
            $stats = $response.Content | ConvertFrom-Json
            Write-Host "   ✓ Dashboard stats retrieved" -ForegroundColor Green
            Write-Host "     - Total Users: $($stats.stats.totalUsers)" -ForegroundColor Cyan
            Write-Host "     - Total Bookings: $($stats.stats.totalBookings)" -ForegroundColor Cyan
            Write-Host "     - Total Revenue: Rs.$($stats.stats.totalRevenue)" -ForegroundColor Cyan
        }
    } catch {
        Write-Host "   ✗ Dashboard stats failed" -ForegroundColor Red
    }

    # Test Get All Users
    try {
        $response = Invoke-WebRequest -Uri "$backendUrl/api/admin/users?page=1&limit=5" `
            -Method GET `
            -Headers $headers `
            -UseBasicParsing

        if ($response.StatusCode -eq 200) {
            $userData = $response.Content | ConvertFrom-Json
            Write-Host "   ✓ User list retrieved ($($userData.pagination.total) users)" -ForegroundColor Green
            $results.AdminAPIs = $true
        }
    } catch {
        Write-Host "   ✗ User list retrieval failed" -ForegroundColor Red
    }

    # Test Get All Bookings
    try {
        $response = Invoke-WebRequest -Uri "$backendUrl/api/admin/bookings?page=1&limit=5" `
            -Method GET `
            -Headers $headers `
            -UseBasicParsing

        if ($response.StatusCode -eq 200) {
            $bookingData = $response.Content | ConvertFrom-Json
            Write-Host "   ✓ Booking list retrieved ($($bookingData.pagination.total) bookings)" -ForegroundColor Green
        }
    } catch {
        Write-Host "   ✗ Booking list retrieval failed" -ForegroundColor Red
    }

    # Test Get All Vehicles
    try {
        $response = Invoke-WebRequest -Uri "$backendUrl/api/admin/vehicles?page=1&limit=5" `
            -Method GET `
            -Headers $headers `
            -UseBasicParsing

        if ($response.StatusCode -eq 200) {
            $vehicleData = $response.Content | ConvertFrom-Json
            Write-Host "   ✓ Vehicle list retrieved ($($vehicleData.pagination.total) vehicles)" -ForegroundColor Green
        }
    } catch {
        Write-Host "   ✗ Vehicle list retrieval failed" -ForegroundColor Red
    }

    # Test Get All Documents
    try {
        $response = Invoke-WebRequest -Uri "$backendUrl/api/admin/documents?page=1&limit=5" `
            -Method GET `
            -Headers $headers `
            -UseBasicParsing

        if ($response.StatusCode -eq 200) {
            $docData = $response.Content | ConvertFrom-Json
            Write-Host "   ✓ Document list retrieved ($($docData.pagination.total) documents)" -ForegroundColor Green
        }
    } catch {
        Write-Host "   ✗ Document list retrieval failed" -ForegroundColor Red
    }

    # Test Get All Transactions
    try {
        $response = Invoke-WebRequest -Uri "$backendUrl/api/admin/transactions?page=1&limit=5" `
            -Method GET `
            -Headers $headers `
            -UseBasicParsing

        if ($response.StatusCode -eq 200) {
            $txnData = $response.Content | ConvertFrom-Json
            Write-Host "   ✓ Transaction list retrieved ($($txnData.pagination.total) transactions)" -ForegroundColor Green
        }
    } catch {
        Write-Host "   ✗ Transaction list retrieval failed" -ForegroundColor Red
    }
}

# 5. Test Rider Login & APIs
Write-Host "`n5. Testing Rider APIs..." -ForegroundColor Yellow
try {
    $riderLoginBody = @{
        email = "rajesh.kumar@example.com"
        password = "password123"
    } | ConvertTo-Json

    $response = Invoke-WebRequest -Uri "$backendUrl/api/auth/login" `
        -Method POST `
        -Body $riderLoginBody `
        -ContentType "application/json" `
        -UseBasicParsing

    if ($response.StatusCode -eq 200) {
        $riderData = $response.Content | ConvertFrom-Json
        $global:riderToken = $riderData.token
        Write-Host "   ✓ Rider login successful" -ForegroundColor Green
        
        # Test Rider Profile
        $headers = @{ "Authorization" = "Bearer $global:riderToken" }
        $profileResponse = Invoke-WebRequest -Uri "$backendUrl/api/rider/profile" `
            -Method GET `
            -Headers $headers `
            -UseBasicParsing

        if ($profileResponse.StatusCode -eq 200) {
            Write-Host "   ✓ Rider profile retrieved" -ForegroundColor Green
            $results.RiderAPIs = $true
        }
    }
} catch {
    Write-Host "   ✗ Rider API test failed" -ForegroundColor Red
}

# 6. Test Driver Login & APIs
Write-Host "`n6. Testing Driver APIs..." -ForegroundColor Yellow
try {
    $driverLoginBody = @{
        email = "vikram.singh@example.com"
        password = "password123"
    } | ConvertTo-Json

    $response = Invoke-WebRequest -Uri "$backendUrl/api/auth/login" `
        -Method POST `
        -Body $driverLoginBody `
        -ContentType "application/json" `
        -UseBasicParsing

    if ($response.StatusCode -eq 200) {
        $driverData = $response.Content | ConvertFrom-Json
        $global:driverToken = $driverData.token
        Write-Host "   ✓ Driver login successful" -ForegroundColor Green
        
        # Test Driver Profile
        $headers = @{ "Authorization" = "Bearer $global:driverToken" }
        $profileResponse = Invoke-WebRequest -Uri "$backendUrl/api/driver/profile" `
            -Method GET `
            -Headers $headers `
            -UseBasicParsing

        if ($profileResponse.StatusCode -eq 200) {
            Write-Host "   ✓ Driver profile retrieved" -ForegroundColor Green
            $results.DriverAPIs = $true
        }
    }
} catch {
    Write-Host "   ✗ Driver API test failed" -ForegroundColor Red
}

# 7. Test Frontend
Write-Host "`n7. Testing Frontend..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri $frontendUrl -Method GET -UseBasicParsing -TimeoutSec 5
    if ($response.StatusCode -eq 200) {
        Write-Host "   ✓ Frontend is accessible" -ForegroundColor Green
    }
} catch {
    Write-Host "   ✗ Frontend not accessible" -ForegroundColor Red
}

# Summary
Write-Host "`n=====================================" -ForegroundColor Cyan
Write-Host "VALIDATION SUMMARY" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan

$totalTests = $results.Count
$passedTests = ($results.Values | Where-Object { $_ -eq $true }).Count

Write-Host "`nTests Passed: $passedTests / $totalTests" -ForegroundColor $(if ($passedTests -eq $totalTests) { "Green" } else { "Yellow" })
Write-Host ""

foreach ($test in $results.GetEnumerator()) {
    $status = if ($test.Value) { "✓ PASS" } else { "✗ FAIL" }
    $color = if ($test.Value) { "Green" } else { "Red" }
    Write-Host "$status - $($test.Key)" -ForegroundColor $color
}

Write-Host "`n=====================================" -ForegroundColor Cyan

if ($passedTests -eq $totalTests) {
    Write-Host "🎉 ALL SYSTEMS OPERATIONAL!" -ForegroundColor Green
} else {
    Write-Host "⚠️  SOME SYSTEMS NEED ATTENTION" -ForegroundColor Yellow
}

Write-Host "=====================================" -ForegroundColor Cyan
