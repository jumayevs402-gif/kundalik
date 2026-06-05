<template>


<div class="cards">


<div class="card blue">

<h3>📊 Reyting</h3>

<h1>92%</h1>

</div>



<div class="card green">


<h3>📚 Fanlar</h3>

<h1>8</h1>


</div>




<div class="card orange">


<h3>📝 Vazifa</h3>

<h1>5</h1>


</div>



</div>


</template>




<style scoped>


.cards{

display:grid;
grid-template-columns:repeat(3,1fr);
gap:20px;
margin-top:30px;

}



.card{

padding:25px;
border-radius:20px;
color:white;

}


.blue{

background:#2563eb;

}


.green{

background:#16a34a;

}



.orange{

background:#ea580c;

}


</style>