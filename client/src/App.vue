<template>
  <div>1</div>
  <!-- <div class="app">
    <h1>当前版本: {{ notifier.version }}</h1>
    <p>当后端版本更新时，你会收到通知</p>
  </div> -->
</template>

<script setup>
// import { onMounted, onBeforeUnmount } from 'vue';
// import { VersionNotifierLongPoll } from '@/utils/versionNotifierLongPoll '

// const notifier = new VersionNotifierLongPoll('http://localhost:3000/version-check', {
//   currentVersion: '1.0',
//   retryDelay: 30000,
// })

// notifier.onUpdate((newVer) => {
//     alert(`检测到新版本 ${newVer}，点击确定刷新`);
// });

// notifier.start();

// import { VersionNotifierPoll } from '@/utils/versionNotifierPoll .js'

// const notifier = new VersionNotifierPoll('http://localhost:3000/version', {
//     currentVersion: '1.0',
//     interval: 5000, // 每5秒轮询
// });

// notifier.onUpdate((newVersion) => {
//     alert(`新版本 ${newVersion} 已上线，点击确认刷新`);
//     //  location.reload();
// });

// notifier.start();

// onBeforeUnmount(() => {
//   notifier.close()
// })
// import { VersionNotifierSSE } from '@/utils/versionNotifierSSE '

// const notifier = new VersionNotifierSSE("http://localhost:3000/events", {
//   currentVersion: '1.0',
// })

// notifier.onUpdate((newVersion) => {
//     alert(`发现新版本 ${newVersion}，请刷新页面`);
// });

// onMounted(() => {
//   notifier.connect()
// })

// onBeforeUnmount(() => {
//   notifier.close()
// })




// import { VersionNotifier } from '@/utils/websocket'
// import { onMounted, onBeforeUnmount } from 'vue';

// const notifier = new VersionNotifier('ws://localhost:3000');

//   // 判断是否连接
//   if (notifier.isOpen()) {
//     console.log('✅ 已连接');
//   }

//   // 发送消息
//   notifier.send({ type: 'chat', content: 'Hello WebSocket' });

//   // 监听消息
//   notifier.onMessage((data) => {
//     console.log('收到服务器消息：', data);
//   });

// onMounted(() => {
//   notifier.connect()
// })

// onBeforeUnmount(() => {
//   notifier.close()
// })
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
</style>
