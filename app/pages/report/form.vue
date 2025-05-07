<template>
  <div></div>
</template>

<script>
export default {
  layout: 'default',
  middleware({ redirect }) {
    return redirect('/')
  }
}
</script> 