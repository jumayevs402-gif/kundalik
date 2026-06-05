<template>


<div class="box">


<h2>
Bugungi darslar
</h2>



<div 
v-for="lesson in lessons"
:key="lesson.name"
class="lesson"
>


<div>

<h3>
{{lesson.name}}
</h3>


<p>
{{lesson.time}}
</p>


</div>



<button>

Kirish

</button>



</div>



</div>


</template>



<script setup>


defineProps({

lessons:Array

})


</script>



<style scoped>


.box{

background:white;
padding:30px;
margin-top:30px;
border-radius:20px;

}



.lesson{

display:flex;
justify-content:space-between;
padding:15px;
border-bottom:1px solid #ddd;

}



button{

background:#2563eb;
color:white;
border:none;
padding:10px 20px;
border-radius:20px;

}


</style>