<!DOCTYPE html>
<html lang="el">
  <head>
    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no">
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
    <title>Θερμιδομετρητής online | Υπολογίζει πόσες θερμίδες έχουν τα τρόφιμα</title>
    <meta name="description" content="Βρείτε και υπολόγισε online της θερμίδες, για πάνω από 600 τροφές και ποτά. Θερμίδες για κρέας, ψάρια, ζυμαρικά, όσπρια κλπ.">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Comfortaa:wght@400;700&display=swap" rel="stylesheet">
    <!--<link rel="structured-data" type="application/json" href="structured-data.json">-->
    <link rel="stylesheet" href="style.min.css?v=0.02"/>

    <!-- og -->
<meta content="Θερμιδομετρητής | Υπολογίζει πόσες θερμίδες έχουν τα τρόφιμα" property="og:title" />
<meta content="Βρείτε και υπολόγισε online της θερμίδες, για πάνω από 600 τροφές και ποτά. Θερμίδες για κρέας, ψάρια, ζυμαρικά, όσπρια κλπ." property="og:description" />
<meta content="thermidometritis.gr" property="og:url" />
<meta content="Thermidometritis" property="og:site_name" />
<meta content="images/thermidometritis.jpg" property="og:image" />
<meta content="1664" property="og:image:width" />
<meta content="960" property="og:image:height" />
    <!-- favicon -->
<link rel="apple-touch-icon" sizes="57x57" href="images/favicons/apple-icon-57x57.png">
<link rel="apple-touch-icon" sizes="60x60" href="images/favicons/apple-icon-60x60.png">
<link rel="apple-touch-icon" sizes="72x72" href="images/favicons/apple-icon-72x72.png">
<link rel="apple-touch-icon" sizes="76x76" href="images/favicons/apple-icon-76x76.png">
<link rel="apple-touch-icon" sizes="114x114" href="images/favicons/apple-icon-114x114.png">
<link rel="apple-touch-icon" sizes="120x120" href="images/favicons/apple-icon-120x120.png">
<link rel="apple-touch-icon" sizes="144x144" href="images/favicons/apple-icon-144x144.png">
<link rel="apple-touch-icon" sizes="152x152" href="images/favicons/apple-icon-152x152.png">
<link rel="apple-touch-icon" sizes="180x180" href="images/favicons/apple-icon-180x180.png">
<link rel="icon" type="image/png" sizes="192x192"  href="images/favicons/android-icon-192x192.png">
<link rel="icon" type="image/png" sizes="32x32" href="images/favicons/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="96x96" href="images/favicons/favicon-96x96.png">
<link rel="icon" type="image/png" sizes="16x16" href="images/favicons/favicon-16x16.png">
<link rel="manifest" href="images/favicons/manifest.json">
<meta name="msapplication-TileColor" content="#ffffff">
<meta name="msapplication-TileImage" content="images/favicons/ms-icon-144x144.png">
<meta name="theme-color" content="#ffffff">
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-KZQ4L2MPLW"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-KZQ4L2MPLW', {
    'anonymize_ip': true
  });
</script>
  </head>
<body>
  <style type="text/css">
  .header-images a {
    color: #5f6e6c;
    font-weight: bolder;
    text-decoration: none;
    flex: 1 1 25%;
    justify-content: center;
    align-items: center;
    display: flex;
    flex-direction: column;
}
.header-images {
    max-width: 600px;
    margin-inline: auto;
}
.header-images .fc-images {
    margin-right: 0;
    margin-bottom: .75rem;
}
@media screen and (max-width: 640px) {
.header-images a {
    font-size: 10px;
}
}
  </style>
<div class="wrapper">

<div class="calories-page-header">
            <h1 class="page-header">Θερμιδομετρητής online</h1>
            <h2 class="page-header">Υπολογίζει πόσες θερμίδες έχουν τα τρόφιμα</h2>
            <div class="page-header-lead">
                <p>Βρείτε και υπολόγισε online της θερμίδες, για πάνω από 600 τροφές και ποτά. Θερμίδες για κρέας, ψάρια, ζυμαρικά, όσπρια κλπ.</p>
            </div>
            <div class="header-images">
                <a href="/">
                    <img width="34px" height="34px" alt="food and beverages thermidometritis" src="images/icons/healthy-food.png" class="fc-images">
                    Θερμιδομετρητής
                </a>
                <a href="./bmi.html">
                    <img width="34px" height="34px" alt="bmi calculator" src="images/icons/bmi.png" class="fc-images">
                    Υπολογισμός (BMI)
                </a>
                <a href="./whr.html">
                    <img width="34px" height="34px" alt="food and beverages thermidometritis" src="images/icons/body-mass.png" class="fc-images">
                    Υπολογισμός (WHR)
                </a>   
                <!-- 
                <img width="34px" height="34px" alt="food and beverages thermidometritis" src="images/icons/fast-food.png" class="fc-images">-->
            </div>
</div>

<div class="selected-foods">
  <div class="list-wrapper">
    <h3>Selected Foods:</h3>
    <ul id="selected-foods-list"></ul>
  </div>
  <div class="calc-wrapper">
    <div id="total-calories"></div>
    <button id="clear-selected-foods-button">Clear List</button>
  </div>
</div>

<div class="alphabet-wrapper" data-selected="0">
  <div class="alphabet-header inner-header">ΕΥΡΕΣΗ Α-Ω</div>
<div class="alphabet-buttons">
  <button class="alphabet-button" data-letter="Α">Α</button>
  <button class="alphabet-button" data-letter="Β">Β</button>
  <button class="alphabet-button" data-letter="Γ">Γ</button>
  <button class="alphabet-button" data-letter="Δ">Δ</button>
  <button class="alphabet-button" data-letter="Ε">Ε</button>
  <button class="alphabet-button" data-letter="Ζ">Ζ</button>
  <button class="alphabet-button" data-letter="Η">Η</button>
  <button class="alphabet-button" data-letter="Θ">Θ</button>
  <button class="alphabet-button" data-letter="Ι">Ι</button>
  <button class="alphabet-button" data-letter="Κ">Κ</button>
  <button class="alphabet-button" data-letter="Λ">Λ</button>
  <button class="alphabet-button" data-letter="Μ">Μ</button>
  <button class="alphabet-button" data-letter="Ν">Ν</button>
  <button class="alphabet-button" data-letter="Ξ">Ξ</button>
  <button class="alphabet-button" data-letter="Ο">Ο</button>
  <button class="alphabet-button" data-letter="Π">Π</button>
  <button class="alphabet-button" data-letter="Ρ">Ρ</button>
  <button class="alphabet-button" data-letter="Σ">Σ</button>
  <button class="alphabet-button" data-letter="Τ">Τ</button>
  <button class="alphabet-button" data-letter="Υ">Υ</button>
  <button class="alphabet-button" data-letter="Φ">Φ</button>
  <button class="alphabet-button" data-letter="Χ">Χ</button>
  <button class="alphabet-button" data-letter="Ψ">Ψ</button>
  <button class="alphabet-button" data-letter="Ω">Ω</button>
  <!-- Add more buttons for the other letters... -->
</div>
</div>

<div class="autocomplete" style="width:300px;">
    <input type="text" id="food-search" placeholder="Search for food items...">
</div>

<ul id="food-list"></ul>
</div>

<?php
// read calories.json file
$file = 'calories.json';
$data = file_get_contents($file);
$calories = json_decode($data, true);

// generate structured data JSON
$structuredData = array(
  '@context' => 'https://schema.org',
  '@type' => 'ItemList',
  'name' => 'List of Foods',
  'numberOfItems' => count($calories['data'])
);

$itemListElement = array();
foreach ($calories['data'] as $group) {
  foreach ($group['items'] as $item) {
    $itemListElement[] = array(
      '@type' => 'ListItem',
      'position' => $item['id'],
      'item' => array(
        'name' => $item['food'],
        'calories' => $item['calories'],
        'servingSize' => $item['quantity']
      )
    );
  }
}

$structuredData['itemListElement'] = $itemListElement;

// encode the structured data in JSON format
$json = json_encode($structuredData);

// output the JSON inline
echo '<script type="application/ld+json">' . $json . '</script>';

?>
<footer>
    <div class="footer-wrapper wrapper">
        <span>Copyright © thermidometritis <?php echo date('Y'); ?></span>
    </div>
</footer>
<script type="text/javascript" src="script.js?v=0.03"></script>
  </body>
</html>
