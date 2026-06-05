<template>


<div class="page">


<StudentSidebar/>


<main>


<StudentHeader 
:student="student"
/>



<StudentCards/>



<StudentLessons
:lessons="lessons"
/>



</main>



</div>


</template>




<script setup>


import StudentSidebar from "./StudentSidebar.vue"

import StudentHeader from "./StudentHeader.vue"

import StudentCards from "./StudentCards.vue"

import StudentLessons from "./StudentLessons.vue"



const student={

name:"Ali Valiyev",

role:"O‘quvchi"

}



const lessons=[

{
name:"Matematika",
time:"09:00"
},


{
name:"Dasturlash",
time:"11:00"
},


{
name:"Ingliz tili",
time:"14:00"
}


]



</script>




<style scoped>


.page{

display:flex;
background:#f4f7fb;
min-height:100vh;

}


main{

flex:1;
padding:30px;

}


</style>