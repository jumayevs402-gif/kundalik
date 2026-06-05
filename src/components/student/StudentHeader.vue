<template>


<div class="header">


<div>

<h1>
Salom, {{student.name}} 👋
</h1>


<p>
Bugungi o‘quv holatingiz
</p>


</div>



<div class="profile">

👨‍🎓

{{student.role}}

</div>



</div>


</template>



<script setup>


defineProps({

student:Object

})


</script>



<style scoped>


.header{

display:flex;
justify-content:space-between;
align-items:center;

}



.profile{

background:white;
padding:15px 25px;
border-radius:20px;

box-shadow:0 5px 15px #ddd;

}


</style>