<!-- eslint-disable max-len -->
<template>
  <div
    ref="containerRef"
    class="map-container"
    :class="{ zoomed: isZoomed, dragging: isDragging }"
    @wheel.prevent="handleWheel"
  >
    <svg ref="svgRef" :viewBox="viewBox" class="map-svg" @click="handleBackgroundClick">
      <path
        id="green-areas"
        fill-rule="evenodd"
        class="green-areas no-show no-label"
        d="m1158.2 499c-7.7 0-14-6.3-14-14 0-7.7 6.3-14 14-14 7.8 0 14 6.3 14 14 0 7.7-6.2 14-14 14zm19.8 333.5c-16 0-29-13-29-29 0-16 13-29 29-29 16 0 29 13 29 29 0 16-13 29-29 29zm-30.3-133.1l-2 59.9c0 0-4.4 14.8 21.3-0.3 2.9-1.7 28.1 3.7 18.9-10.3-1.2-6.5-20.3-56.8-21.3-60.4-0.1-7.9-6.6-6-6.6-6-6.7 1.1-10.4-4.8-10.3 17.1zm28.3 159.6c0.5-12.1 9.4-11 9 0-0.3 8.9-1 38.4-1 43 0.1 8.7-9.7 9.6-9 0m-6 28c-3.4 9.3-20.6 48.3-22.5 54.3-2.6 8.3 4.3 8.4 7.5 9.7 3.2 1.3 10.6 4.5 18 7 5.5 1.8 8.8 2.3 9-5 0.2-7.3 1.7-50.2 2-63 0.5-18.8-6.2-24.4-14-3zm-38-101c0 2.8 0 10 0 10l21 1c0 0-10-12.4-13-15-6.5-5.6-8 1.2-8 4zm79 6h20c0 0 0.4-6.9 0-10-0.4-3.7-4.4-11.5-12.4-0.9-3.6 5.1-7.6 10.9-7.6 10.9zm-561-369c0 0 50 1.2 58 6 20.5 4.3 56.5 14.5 61 15 4.5 0.5 14.6-2.6 12 19-2.6 21.6-4.3 115.7-5 132-0.7 16.3-4.1 14.4-20 14-15.9-0.4-101-4-101-4 0 0-15 5.4-10-22-0.1-29.3 5-160 5-160zm-490 64c3.8-7 11-24.4 13-27 2-2.6 1.5-12.1 16-11 14.5 1.1 35 2.7 39 3 4 0.3 8.1-3.5 9 10 0.9 13.5-2.6 111.2-3 121-0.4 9.8-1.7 9.2-12 9-10.3-0.2-29 0-29 0 0 0-31.8-60.5-35-66-9.6-16.6-1.8-32 2-39zm1198 417c-0.8 7.6-2.1 69.3-2 74 0.1 4.7-4.2 12.3 18 13 23.5-3.7 85.3-14.2 92-15 6.7-0.8 17.8-0.4 13-15-4.8-14.6-20.4-59.2-18-53 2.4 6.2-3.3-17.4-16-12-21.7-0.8-75-2-75-2 0 0-14.7-3.9-12 10zm25 103l-13 27 48 20-8-51zm82-143l15 49 19-6-15-51zm-91-356l-1 32 12 48 28-8-13-75zm-25-195l9 49 20-2-9-51zm-544-114l23 9c0 0 2-4.8 3-10 1-5.2 7.8-14.5 18-14 10.2 0.5 130 4 130 4l-146-66zm175 25v-34l92 34zm39 488v28l43 1 1-33h-7v-2h-17l1 6zm-105 37c7.1-0.1 71.5 1.7 76 2 4.5 0.3 6.2-0.6 6 9-0.2 9.6-0.1 10.4-12 13-11.9 2.6-13.8 3.3-32 1-18.2-2.3-38.6-8.5-42-9-9.8-1.5-7.4-19.6 4-16zm-103 79c3 1.8 13.2 7.1 15.5 7.4 2.3 0.4 13.8 0.7 17.5-0.4 3.7-1.1 16.1-3.3 17-5 0.9-1.7 8.3-4.4-5-6-13.3-1.6-43-2-43-2 0 0-10.6-0.8-5 4m-16 5v18l71 6 12 2c0 0 4.7-19.5 3-20-0.2-0.1 6.2 1.1-2 0.2-8.2-1-30.9 6.5-45.5 8.2-15.4-1.4-38.3-18.4-38.5-14.4zm-613.9-426.6c-4 15.6-4.3 15.3-6.5 21.6-2.8 9.5-9.3 9.6-8.8-0.1-0.2-1.8 2.4-8.2 6.4-23.8 4.1-15.5 2.8-13.4 5.5-21.4 1.5-7.2 8.9-9.7 9.1 0.1-0.2 3.1-1.7 8.1-5.7 23.6zm-31.1 65.6c-2.8 5.1 6.3-12.3 7-15 0.6-6 12.1-12.1 8 3-4.1 15.1-11 21-11 21 0 0-7.8 11.9-8 18-0.2 6.1-9.8 6.4-8-4 1.8-10.4 14.8-28.1 12-23zm-12 54c-3.6-13.1 5-17.8 9-2 3.6 14.4 13.8 28.1 14.7 29.5 0.8 1.4 13.3 24.6 14.6 28.8 6.6 8.8-0.9 16.6-7.3 4.7-3.6-6.8-17.1-31.3-19.8-35.1-2.7-3.8-10.5-23.5-11.2-25.9zm52 119.9c0 9.4 12.1 11.9 9.4-0.3-2.5-11.5-3.5-17.6-5.4-23.6-1-9.6-11.6-12.2-8 3 1.1 5.3 4 13.8 4 20.9zm3 34.1c-0.8-10.9 8.7-12.6 9 0 0.2 6.9-0.9 20.5-1 25 1.3 7.7-9.3 13.5-9 0m34 26c-12.7 0-14.3 8.8 0 9 7.5 0.1 35.6-0.2 38.8 0 13.7 2.9 20.1-9.2-2.8-8-12.5-0.5-32.1-1-36-1zm70 2c-12.7 0-14.3 8.8 0 9 7.5 0.1 35.6-0.2 38.8 0 13.7 2.9 20.1-9.2-2.8-8-12.5-0.5-32.1-1-36-1zm72.6 1.9c-8.3 0.1-9.3 9 0 9 4.9 0 23.3-0.6 25.4-0.4 8.9 2.7 13.1-9.5-1.9-8-8.1-0.3-21-0.7-23.5-0.6zm56 2c-8.3 0.1-9.3 9 0 9 4.9 0 23.3-0.6 25.4-0.4 8.9 2.7 13.1-9.5-1.9-8-8.1-0.3-21-0.7-23.5-0.6zm57 1c-8.3 0.1-9.3 9 0 9 4.9 0 23.3-0.6 25.4-0.4 8.9 2.7 13.1-9.5-1.9-8-8.1-0.3-21-0.7-23.5-0.6zm320 9c-8.3 0.1-9.3 9 0 9 4.9 0 23.3-0.6 25.4-0.4 8.9 2.7 13.1-9.5-1.9-8-8.1-0.3-21-0.7-23.5-0.6zm605.5-37.8c-2.6-7.8-11.3-6.2-8.6 2.7 1.4 4.7 7.4 22 7.9 24.1 0 9.3 12.9 9.7 7.1-4.1-2.1-7.9-5.6-20.3-6.4-22.7zm-14.2-55.9c-2.1-8-10.9-6.9-8.7 2.1 1.1 4.8 6.1 22.5 6.4 24.6-0.4 9.3 12.3 10.4 7.4-3.7-1.7-8-4.4-20.5-5.1-23zm-15-61c-2.1-8-10.9-6.9-8.7 2.1 1.1 4.8 6.1 22.5 6.4 24.6-0.4 9.3 12.3 10.4 7.4-3.7-1.7-8-4.4-20.5-5.1-23zm-11.2-113.7c0.1-8.3-8.7-9.6-9-0.3-0.2 4.9-0.1 23.3-0.4 25.4-3 8.8 9 13.4 8-1.6 0.6-8.1 1.4-20.9 1.4-23.5zm-508.1 270.4c-8.3 0.1-9.3 9 0 9 4.9 0 23.3-0.6 25.4-0.4 8.9 2.7 13.1-9.5-1.9-8-8.1-0.3-21-0.7-23.5-0.6zm8-317c-8.3 0.1-9.3 9 0 9 4.9 0 23.3-0.6 25.4-0.4 8.9 2.7 13.1-9.5-1.9-8-8.1-0.3-21-0.7-23.5-0.6zm-54-2c-8.3 0.1-9.3 9 0 9 4.9 0 23.3-0.6 25.4-0.4 8.9 2.7 13.1-9.5-1.9-8-8.1-0.3-21-0.7-23.5-0.6zm-207.6-31.9c-8.3-0.5-10 8.3-0.7 8.9 4.9 0.4 23.3 1.1 25.3 1.4 8.7 3.3 13.8-8.5-1.2-8.1-8.2-0.9-20.9-2.1-23.4-2.2zm-57-6c-8.3-0.5-10 8.3-0.7 8.9 4.9 0.4 23.3 1.1 25.3 1.4 8.7 3.3 13.8-8.5-1.2-8.1-8.2-0.9-20.9-2.1-23.4-2.2zm-56-5c-8.3-0.5-10 8.3-0.7 8.9 4.9 0.4 23.3 1.1 25.3 1.4 8.7 3.3 13.8-8.5-1.2-8.1-8.2-0.9-20.9-2.1-23.4-2.2zm-56-6c-8.3-0.5-10 8.3-0.7 8.9 4.9 0.4 23.3 1.1 25.3 1.4 8.7 3.3 13.8-8.5-1.2-8.1-8.2-0.9-20.9-2.1-23.4-2.2zm-57-6c-8.3-0.5-10 8.3-0.7 8.9 4.9 0.4 23.3 1.1 25.3 1.4 8.7 3.3 13.8-8.5-1.2-8.1-8.2-0.9-20.9-2.1-23.4-2.2zm-56-5c-8.3-0.5-10 8.3-0.7 8.9 4.9 0.4 23.3 1.1 25.3 1.4 8.7 3.3 13.8-8.5-1.2-8.1-8.2-0.9-20.9-2.1-23.4-2.2zm-57-6c-8.3-0.5-10 8.3-0.7 8.9 4.9 0.4 23.3 1.1 25.3 1.4 8.7 3.3 13.8-8.5-1.2-8.1-8.2-0.9-20.9-2.1-23.4-2.2zm-56-6c-8.3-0.5-10 8.3-0.7 8.9 4.9 0.4 23.3 1.1 25.3 1.4 8.7 3.3 13.8-8.5-1.2-8.1-8.2-0.9-20.9-2.1-23.4-2.2zm807.6 77.9c-8.3 0.1-9.3 9 0 9 4.9 0 23.3-0.6 25.4-0.4 8.9 2.7 13.1-9.5-1.9-8-8.1-0.3-21-0.7-23.5-0.6zm210.5 5c-8-1.4-14.9 7.1-4.3 9.7 15.2 0.2 101.3 2.6 107.8 2.9 12.7 0.8 13.1-8.5 2-10.5-25.4-0.6-97.7-2.1-105.5-2.1zm-154.5-3c-8.3 0.1-9.3 9 0 9 4.9 0 23.3-0.6 25.4-0.4 8.9 2.7 13.1-9.5-1.9-8-8.1-0.3-21-0.7-23.5-0.6zm-536.2 302c-9.3 0.2-10.4 9 0 9 5.5-0.1 26.1-0.8 28.4-0.6 10 2.6 14.7-9.5-2-8-9.2-0.3-23.5-0.5-26.4-0.4zm53 1c-9.3 0.2-10.4 9 0 9 5.5-0.1 26.1-0.8 28.4-0.6 10 2.6 14.7-9.5-2-8-9.2-0.3-23.5-0.5-26.4-0.4zm63.9 1.9c-12.7 0-14.5 9.2-0.2 9.3 7.5 0.1 35.7-0.4 38.9-0.1 13.6 2.9 20.3-9.7-2.7-8.3-12.5-0.5-32.1-0.9-36-0.9zm71 2c-12.7 0-14.5 9.2-0.2 9.3 7.5 0.1 35.7-0.4 38.9-0.1 13.6 2.9 20.3-9.7-2.7-8.3-12.5-0.5-32.1-0.9-36-0.9zm203.8-312.3c-16 0-17.4 10.4 0.6 10.6 9.5 0.2 44.9-0.2 49 0.1 17.4 3.3 24.6-10.9-4.2-9.5-15.7-0.5-40.5-1.2-45.4-1.2zm356.1 326.6c-26.2-0.2-28.3 10.7 1.2 11.2 15.4 0.2 73.4 0.3 80.1 0.7 28.5 3.7 40.2-11.2-6.9-10.1-25.8-0.8-66.4-1.8-74.4-1.8zm-866.2-59.1l40 0.1v19.9c0 0 0.9 5.9-6 6-6.9 0.1-27 0-27 0 0 0-7.3-0.6-7-6 0.3-5.4 0-20 0-20zm603 53c0 0 25.8 0.4 29.1 0.5 5.3 0.2 9.1 9.1-3.1 9.5-12.2 0.4-13.8-1.3-19 1-5.2 2.3-12.9 1.1-13-2-0.1-3.1-0.4-9.6 6-9zm64 2c2.2-0.2 4.7-0.3 7 0 2.3 0.3 8.1 5.8 2 8-6.1 2.2-10.1 1.1-11 1-3-0.3-7.7-7.8 0-9m49 10c-2.8 0-5-2.2-5-5 0-2.8 2.2-5 5-5 2.8 0 5 2.2 5 5 0 2.8-2.2 5-5 5zm99 3c-2.8 0-5-2.2-5-5 0-2.8 2.2-5 5-5 2.8 0 5 2.2 5 5 0 2.8-2.2 5-5 5zm-571.8-364.8c-8.4-1-8.2 8.1-3.4 8.2 8.1 0.3 43.2 4.6 43.2 4.6 0 0 73.9 17.5 78 19 4.9 1.7 9-7.7 3-9-14.9-3.3-72-17-72-17 0 0-46.4-5.5-48.8-5.8zm537.4 47c-2.6 0-4.6-2.1-4.6-4.6 0-2.6 2-4.6 4.6-4.6 2.5 0 4.6 2 4.6 4.6 0 2.5-2.1 4.6-4.6 4.6zm-70-2c-2.6 0-4.6-2.1-4.6-4.6 0-2.6 2-4.6 4.6-4.6 2.5 0 4.6 2 4.6 4.6 0 2.5-2.1 4.6-4.6 4.6zm-4.6 25.8h20l-5 145c0 0 3.5 2.5 4-3 0.5-5.5 5-144 5-144 0 0-8.4-9.4-10.5-10.9-2.1-3.4-14.2-4.3-13.5 1.9m58 12l21 1c0 0-0.7-8-1-11-0.7-7.3-9.5-5.9-14-2-4.5 3.9-11.1 8-11 14 0.1 6-3.1 135.4-3 139 0.1 4.7 3 5 3 5zm-24.2 4.2c0.6-5.8 8.4-6.1 8.2-0.2-0.1 3.4-1 56.7-1.1 59.9-0.1 3.8-8.2 4.1-8.5 0-0.1-3.5 1.1-56.1 1.4-59.7zm-2 79c0.6-5.8 8.4-6.1 8.2-0.2-0.1 3.4-1 56.7-1.1 59.9-0.1 3.8-8.2 4.1-8.5 0-0.1-3.5 1.1-56.1 1.4-59.7zm-1069.8 273.8v16c0 0 706 20.7 711.7 19.8 5.7-0.9 172.6 14.3 184.3 16.2 11.7 1.9 123 41.6 129.5 45.2 6.4 3.5-55.7-24.8-70.5-30.2-14.8-5.4-96-27-96-27 0 0-37.3-9.3-59.4-12.3-22.1-3-65.1-6.4-101.7-7.4-36.6-1-697.9-20.3-697.9-20.3zm1171.8 157.9l33.2 15.1 144 75 69 28 11-14-167-69zm-100-189.9c0 0-1.2 57.9-1.8 63-0.6 5.1-9.3 34.3-13 41-3.7 6.7-18.4 19.8-24 22-5.5 2.2-11.2 6.1 2 5 13.3-1.2 27.6-18.3 30-27 2.4-8.7 12.9-33 13-42 0.2-9 1.9-51.3 0.6-55.9-1.1-3.9-6.8-6.1-6.8-6.1zm48.9 2.8c0.3-3.1 8.1-8.8 8.1-8.8l-3.9 146.5c0 0 1.1 22.3 15.4 34 6.2 5.1-12.2-3.2-14.3-6.5-2-3.4-9.6-13.8-10-35-0.1-6.5 4.5-127.1 4.7-130.2zm327.3 236.2l-3 34-16.3 21.3-89.8-37.6m-298.9-636.7c0 0-2.2 7.5 3 8 5.3 0.5 8 0 8 0l8-8zm19-0.2c0 0 5.1-132 5-136.8-1.9-3.6-4-3.8-4-8 0.1-4.2 0-27 0-27 0 0 6.9-0.5 7 10 0.1 10.5-3 156-3 156zm46.9-171.8c0 0-7.8 2.4-8.2 12.3-0.3 9.8-4.4 155.6-4.4 155.6l4.7 6.1 3-140h4zm-7.8 174.2l19.9-0.2c0 0 0.1 7.9-6 8-9.3 0.3-13.7-5.7-13.9-7.8zm-25.1-12.2c0.8 4.8 10 2.9 10 0-0.1-2.9 3.4-112.3 2.9-115.1-0.6-4-9.5-3.3-9.2 0.2 0.1 2.5-3.7 111.9-3.7 111.9m4-128c0.2 2.6 9 4.1 9.2-0.1 0.2-4.6 0.9-27.6 0.8-29.9-0.2-4.2-8.3-4.5-9 1-0.4 3-1.3 26.4-1 29zm195 256c-0.7-8.7 8.7-5 8-1-0.6 3.2 0 11 0 11 0 0 4.7 11.4 5 17 0.3 5.6-7.4 7.9-9 3-1.7-4.8-4-21-4-21 0 0 0.3-5.4 0-9zm-52-280c0 0-25.4 17.8-22.7 16.2 2.7-1.7-2.8-1-2.8 9.7 0 10.6-0.5 66.1-0.5 66.1l41 2z"
      />
      <path
        id="bkb"
        fill-rule="evenodd"
        class="c no-label"
        d="m1413 960.4l9.7 9.7c2.6-3.1 4.1-7.2 4.1-11.5q0-2.5-0.6-4.9c-5 1.1-9.5 3.4-13.2 6.7zm-2.6 2.6c-3.3 3.7-5.6 8.2-6.7 13.2q2.4 0.6 4.9 0.6c4.3 0 8.4-1.5 11.5-4.1zm21.9-9.9q-1.3 0-2.5 0.1 0.7 2.6 0.7 5.4c0 5.4-2 10.3-5.2 14.1l7 7 19.3-19.3c-5.2-4.5-11.9-7.3-19.3-7.3zm-23.7 27.4q-2.8 0-5.4-0.7-0.1 1.2-0.1 2.5c0 7.4 2.8 14.1 7.3 19.3l19.3-19.3-7-7c-3.8 3.2-8.7 5.2-14.1 5.2zm52.8 4.3q0.1-1.3 0.1-2.5c0-7.4-2.8-14.2-7.3-19.3l-19.3 19.3 7 7c3.8-3.2 8.7-5.2 14.1-5.2q2.8 0 5.4 0.7zm-0.6 3.6q-2.3-0.6-4.8-0.6c-4.4 0-8.4 1.5-11.6 4.1l9.8 9.7c3.2-3.7 5.6-8.2 6.6-13.2zm-18.9 6c-2.6 3.2-4.1 7.2-4.1 11.6q0 2.5 0.6 4.8c5-1 9.5-3.4 13.2-6.6 0 0-9.7-9.7-9.7-9.8zm-2.6-2.5l-7-7-19.3 19.3c5.1 4.5 11.9 7.3 19.3 7.3q1.2 0 2.5-0.1-0.7-2.6-0.7-5.4c0-5.4 2-10.3 5.2-14.1z"
      />
      <path
        id="swimmingpool"
        fill-rule="evenodd"
        class="no-label"
        d="m678.3 593.6c0.2 0.3 0.1 0.6-0.2 0.7l-0.7 0.3c-1 0.5-2.1 0.5-3.1 0l-1.4-0.6c-0.7-0.4-1.6-0.4-2.3 0l-1.3 0.6c-1 0.5-2.2 0.5-3.2 0l-2.6-1.3-4.9 1c-0.3 0.1-0.5-0.1-0.6-0.3-0.1-0.3 0.1-0.6 0.4-0.7l6.9-2v-0.1c-1.5-1.8-2.1-3.6-2.2-5.4-0.2-3 1.2-5.7 1.7-6.7q0.1-0.2 0.2-0.3c0.7-1.6 2.6-2.2 4.2-1.5 1.6 0.7 2.3 2.6 1.5 4.1q-0.1 0.2-0.2 0.5c-0.6 1.1-1.1 2.3-1.1 3.5 0.1 0.6 0.3 1.2 0.8 1.9 0.6 0.7 1.8 1.7 3.9 2.6 1.9 0.8 3.4 2 4.2 3.7zm5.7-11c2.8 0 5.1 2.3 5.1 5.1 0 2.8-2.3 5.1-5.1 5.1-2.8 0-5.1-2.3-5.1-5.1 0-2.8 2.3-5.1 5.1-5.1zm-29.8 20.8c0.4-0.5 1-0.5 1.5-0.2l1.6 1.3c0.9 0.7 2.2 0.6 3-0.1l0.1-0.1c1.6-1.5 4.2-1.5 5.8 0 0.8 0.7 2.2 0.7 3 0 1.6-1.5 4.2-1.5 5.8 0 0.8 0.7 2.2 0.7 3 0 1.6-1.5 4.1-1.5 5.7-0.1l0.1 0.1c0.8 0.7 2.1 0.7 2.9 0 1.5-1.5 3.9-1.6 5.5-0.3l1.4 1.2c0.5 0.4 0.5 1 0.2 1.5-0.4 0.4-1.1 0.4-1.5 0.1l-1.4-1.2c-0.8-0.7-2-0.7-2.8 0.1-1.6 1.5-4.1 1.5-5.7 0.1l-0.1-0.1c-0.8-0.7-2.1-0.7-2.9 0-1.6 1.5-4.2 1.5-5.8 0-0.9-0.7-2.2-0.7-3 0-1.6 1.5-4.2 1.5-5.8 0-0.8-0.7-2.2-0.7-3 0l-0.1 0.1c-1.6 1.5-4 1.5-5.7 0.2l-1.6-1.2c-0.5-0.4-0.5-1-0.2-1.4zm0-6c0.4-0.5 1-0.5 1.5-0.2l1.6 1.3c0.9 0.7 2.2 0.6 3-0.1l0.1-0.1c1.6-1.5 4.2-1.5 5.8 0 0.8 0.7 2.2 0.7 3 0 1.6-1.5 4.2-1.5 5.8 0 0.8 0.7 2.2 0.7 3 0 1.6-1.5 4.1-1.5 5.7-0.1l0.1 0.1c0.8 0.7 2.1 0.7 2.9 0 1.5-1.5 3.9-1.6 5.5-0.3l1.4 1.2c0.5 0.4 0.5 1 0.2 1.5-0.4 0.4-1.1 0.4-1.5 0.1l-1.4-1.2c-0.8-0.7-2-0.7-2.8 0.1-1.6 1.5-4.1 1.5-5.7 0.1l-0.1-0.1c-0.8-0.7-2.1-0.7-2.9 0-1.6 1.5-4.2 1.5-5.8 0-0.9-0.7-2.2-0.7-3 0-1.6 1.5-4.2 1.5-5.8 0-0.8-0.7-2.2-0.7-3 0l-0.1 0.1c-1.6 1.5-4 1.5-5.7 0.2l-1.6-1.2c-0.5-0.4-0.5-1-0.2-1.4z"
      />
      <path
        id="club-house"
        class="no-label"
        d="m759.4 587.7h0.8c0.4 0 0.8-0.4 0.8-0.8v-3.3c0-0.4-0.4-0.8-0.8-0.8h-5.6c0-2.5 0-5.4 0-8 0-0.4-0.4-0.8-0.8-0.8h-26.6c-0.4 0-0.8 0.4-0.8 0.8 0 2.6 0 5.5 0 8h-5.6c-0.4 0-0.8 0.4-0.8 0.8v3.3c0 0.4 0.4 0.8 0.8 0.8h0.8c0 2.6 0 21.8 0 22.5h-0.8c-0.4 0-0.8 0.3-0.8 0.8v3.2c0 0.4 0.4 0.8 0.8 0.8h39.4c0.4 0 0.8-0.4 0.8-0.8v-3.2c0-0.5-0.4-0.8-0.8-0.8h-0.8c0-2.6 0-21.9 0-22.5zm-31.4-12.1h25v1.9l-1.8 1c-1.2 0.6-2.5 0.6-3.7 0-1.6-0.9-3.5-0.9-5.2 0-1.1 0.6-2.4 0.7-3.6 0-1.7-0.9-3.6-0.9-5.2 0-1.2 0.6-2.5 0.6-3.7 0l-1.8-1zm0 3.8l1.1 0.6c1.6 0.9 3.5 0.9 5.2 0 1.1-0.7 2.5-0.7 3.6 0 1.7 0.9 3.7 0.8 5.2 0 1.1-0.7 2.5-0.7 3.6 0 1.7 0.9 3.6 0.9 5.2 0l1.1-0.6v3.5h-25zm31.4 34h-37.8v-1.6h37.8zm-36.2-10.5v-8h4v8zm23.3-8.8h-12c-0.5 0-0.8 0.4-0.8 0.8v15.3h-1.6v-17.7h16.9v17.7h-1.6v-15.3c0-0.4-0.4-0.8-0.9-0.8zm-0.8 1.6v14.5h-4.4v-14.5zm-6 0v14.5h-4.4v-14.5zm14 7.2v-8h4.1v8zm-32.2-16.8v-1.7h37.8v1.7z"
      />
      <path
        id="soccer"
        class="d no-label"
        d="m177.1 553c0-12.6 10.3-22.9 22.9-22.9 12.6 0 22.9 10.3 22.9 22.9 0 12.6-10.3 22.9-22.9 22.9-12.6 0-22.9-10.3-22.9-22.9zm21.8-19.6c0 0.6-0.3 1.1-0.8 1.4l-6.1 3.4q-0.2 0.1-0.4 0.1l-0.6 0.2 0.3 2.5 5.8 1.1q0.5 0.1 0.8 0.5l7-3.5q0-0.1 0-0.1v-3c0-0.8 0.6-1.5 1.4-1.6-2-0.7-4.1-1-6.3-1q-0.6 0-1.1 0zm-12.3 5.3c-3.1 2.9-5.3 6.9-6 11.3l5.2-2.6q0-0.1 0.1-0.3l3.7-5.5c0.2-0.3 0.5-0.5 0.9-0.6l-0.3-2.3-2 0.5c-0.7 0.2-1.3-0.1-1.6-0.5zm-6.1 12.3q-0.1 1-0.1 2c0 2.2 0.4 4.4 1 6.4l4.5 4.9q0.2-0.3 0.5-0.4l2.9-1.5q0.3-0.1 0.5-0.1l0.7-8c-0.4-0.1-0.8-0.3-1.1-0.7l-3.4-4.6q-0.2-0.3-0.3-0.6zm5 14.1l-3.1-3.4c0.9 1.9 2.2 3.6 3.7 5.1q-0.3-0.6-0.5-1.1-0.1-0.3-0.1-0.6zm14.5 7.5c4.2 0 8.1-1.3 11.3-3.5l0.4-3.2q-0.3 0-0.6-0.1l-4.9-1.1q-0.6-0.1-0.9-0.5l-7.9 3.7q0 0 0 0l-0.4 3q-0.1 0.4-0.3 0.7 1.1 0.6 2.3 1 0.5 0 1 0zm12.5-7.1l-0.3 2.9c3.4-2.7 5.9-6.6 6.9-11l-2.4 1.2q0 0.1-0.1 0.2l-3.7 6.3q-0.2 0.2-0.4 0.4zm4.3-7.9l2.5-1.2q0.3-1.7 0.3-3.4c0-4.3-1.4-8.3-3.7-11.5q-0.1 0.6-0.5 1l-1.4 1.4c-0.4 0.4-0.8 0.5-1.2 0.5l0.6 8.4q0.2 0.2 0.4 0.4l2.7 3.8q0.2 0.3 0.3 0.6zm-25.5-3.4l-0.7 8.1q0.2 0.1 0.4 0.2l5.7 3.8q0.4 0.3 0.6 0.7l7.6-3.5q0-0.2 0-0.4v-6.5q0-0.4 0.2-0.7l-7.4-4.3q-0.2 0.1-0.4 0.2l-5.9 2.4zm6.8-3.3l7.4 4.3q0.2-0.1 0.4-0.2l5.9-2.4q0.3-0.1 0.7-0.1l-0.6-8.4-6.3-3.7q-0.3-0.2-0.5-0.6l-6.9 3.5q0.1 0.2 0.1 0.4v6.5q0 0.4-0.2 0.7z"
      />
      <!-- Todos los paths originales -->
      <path
        id="pol-1"
        class="pol-1"
        d="m1132 840h19v66c0 0-11.1 52.5-34 58 0 0 14.5 19.5-74-22 0 0-134.9-43.5-169-41l4-20 92 18c0 0 81.9 21.8 131 39 0 0 22.5 2.2 30-45z"
      />
      <path id="pol-2" class="pol-2" d="m1074 816l-1 95 33 10 9-104z" />
      <path id="pol-3" class="pol-3" d="m1019 820l17-4 23 1-4 88-39-12z" />
      <path id="pol-4" class="pol-4" d="m792 809l-2 48 65 1 146 29v-65l-47 7-104-19z" />
      <path id="pol-5" class="pol-5" d="m640 805v46l130 4v-47z" />
      <path id="pol-6" class="pol-6" d="m528 801l-2 48 95 2v-48z" />
      <path id="pol-7" class="pol-7" d="m358 797v48l151 3v-47z" />
      <path id="pol-8" class="pol-8" d="m185 791l-22 47 176 4 1-47z" />
      <path id="pol-9" class="pol-9" d="m791 874v19l-653-18 9-20z" />
      <path
        id="pol-10"
        class="pol-10"
        d="m158 329l28 9-47 166c0 0-15.6 27.2-16 43-0.4 15.8 4.7 27.8 9 37 4.3 9.2 25.5 49.4 29 56 3.5 6.6 18.1 33.3 17 71-1.1 37.7 0 51.3-2 62l-50 93 13 1-1 8-56-3c0 0 64.7-98.4 68-113 3.3-14.6-3.9-79.7-5-81-1.1-1.3-46.5-92.7-50-94 0 0-16-15.6-16-32 0-16.4 30-53 30-53z"
      />
      <path
        id="pol-11"
        class="pol-11"
        d="m157 328l10 2 1-11 294 30 248 26 73 16c0 0 1.4-19.7 5-22l21-63 18-54-21-8-39 113-602-58zm28 9"
      />
      <path id="pol-12" class="pol-12" d="m203 340l-11 45 161 17 4-46z" />
      <path id="pol-13" class="pol-13" d="m375 357l-4 48 152 14 3-46z" />
      <path id="pol-14" class="pol-14" d="m543 376l-3 47 155 15 85 21 2-50-79-19z" />
      <path id="pol-15" class="pol-15" d="m803 413l-1 49 189 5v-48z" />
      <path id="pol-16" class="pol-16" d="m809 356l-6 18-1 22 190 3 1-38z" />
      <path id="pol-17" class="pol-17" d="m828 301l-10 35 175 8 1-40z" />
      <path
        id="pol-18"
        class="pol-18"
        d="m979 267l-1-22h-130l-13 37 235 10c0 0 33.5 9.2 37 13l26 1v14l-10 1-3 140h20l5-138-4-2v-34c0 0-21.9-0.4-65-19z"
      />
      <path id="pol-19" class="pol-19" d="m1010.1 305.8l-3.1 161.2 39-1 5-159z" />
      <path id="pol-20" class="pol-20" d="m1064 467l40 2 2-148c0 0-14.1-0.1-38-13" />
      <path id="pol-21" class="pol-21" d="m1114 683l-3 102 20 1 2-101z" />
      <path
        id="pol-22"
        class="pol-22"
        d="m1055 751l8-1-2 36 33-1 1-106h-38zm-16 4h-21v28l-113-3 2-48 129 4z"
      />
      <path id="pol-23" class="pol-23" d="m908 677l-1 39 132 4 1-39z" />
      <path id="pol-24" class="pol-24" d="m851 674l-3 104 41 2 1-106z" />
      <path id="pol-25" class="pol-25" d="m795 674l-3 102 41 2 1-103z" />
      <path id="pol-26" class="pol-26" d="m642 726l-1 47 130 3 2-48z" />
      <path id="pol-27" class="pol-27" d="m645 669l-2 39 131 3 1-38z" />
      <path id="pol-28" class="pol-28" d="m529 720l-1.6 49.5 96.6 2.2-0.5-49.2z" />
      <path id="pol-29" class="pol-29" d="m532 665l-1 40 94 2 1-40z" />
      <path id="pol-30" class="pol-30" d="m474 664l-2 104h40l2-103z" />
      <path id="pol-31" class="pol-31" d="m418 661l-3 80h39l4-77z" />
      <path id="pol-32" class="pol-32" d="m361 660l-2 104h40l2-103z" />
      <path id="pol-33" class="pol-33" d="m210 714l-1 44 132 6v-47z" />
      <path id="pol-34" class="pol-34" d="m200 657c0 0 8.6 20 8 37l136 5 1-39z" />
      <path id="pol-35" class="pol-35" d="m197 420l-14 54 55 4 1-53c1.7-5.3-42-5-42-5z" />
      <path id="pol-36" class="pol-36" d="m249 636l41 1 4.1-207.1-39.1-3.9z" />
      <path id="pol-37" class="pol-37" d="m305.2 638l40 1 5.5-203.9-39.7-4.1z" />
      <path id="pol-38" class="pol-38" d="m361.5 639.7l39.3 1.3 4.6-202-38.6-2.9z" />
      <path id="pol-39" class="pol-39" d="m419.8 640.7l37.3 1.3 4.6-198-38.6-3.3z" />
      <path id="pol-40" class="pol-40" d="m474.8 642.6l39.3 1.3 4.9-193.4-38.3-3z" />
      <path id="pol-41" class="pol-41" d="m530 644l41 1 3-188-37-3" />
      <path id="pol-42" class="pol-42" d="m586 647l41 1 3-188-37-3" />
      <path id="pol-43" class="pol-43" d="m796 652l40 2 4-161-39-1z" />
      <path id="pol-44" class="pol-44" d="m853 652l40 2 4-161-39-1z" />
      <path id="pol-45" class="pol-45" d="m914 493l-1 48 131 4v-47z" />
      <path id="pol-46" class="pol-46" d="m912 558l-1 40 131 3-1-38z" />
      <path id="pol-47" class="pol-47" d="m911 614l-1 40 131 3-1-38z" />
      <path id="pol-48" class="pol-48" d="m1062 498l-4 160 40 2 3-161z" />
      <path id="pol-49" class="pol-49" d="m1119 515l-5 145 18 1 7-146z" />
      <path
        id="pol-50"
        class="pol-50"
        d="m1211 836l19 1-4 139c0 0-4 24 29 32l95 39c0 0 13.1 7.3 32 3l-13 26-118-46c0 0-56.9-9.2-44-73z"
      />
      <path id="pol-51" class="pol-51" d="m1245 934l-1 51 38 15v-67z" />
      <path id="pol-52" class="pol-52" d="m1300 935l-1 73 40 14v-86z" />
      <path id="pol-53" class="pol-53" d="m1409 1046l9 52 18-2-8-55z" />
      <path id="pol-54" class="pol-54" d="m1444 1040l9 52 41-6-11-52z" />
      <path id="pol-55" class="pol-55" d="m1496.2 948.3l-18.2 7.7 18 51 14 77 19-4-13-77z" />
      <path id="pol-56" class="pol-56" d="m1245 917l206 5-13-40-192-5z" />
      <path id="pol-57" class="pol-57" d="m1248 821l-2 38 186 4-12-37zm237 79l-21 6" />
      <path id="pol-58" class="pol-58" d="m1412 622l-28 8 25 106 55 171 19-9-48-149z" />
      <path id="pol-59" class="pol-59" d="m1240.2 741.1l14.8 48.9 139.5 3.2-13.5-48.2z" />
      <path id="pol-60" class="pol-60" d="m1183 691l27 81 19-6-27-83z" />
      <path id="pol-61" class="pol-61" d="m1198 517l-21-1-4 146h20z" />
      <path id="pol-62" class="pol-62" d="m1220 685l12 40 143 3-8-41z" />
      <path id="pol-63" class="pol-63" d="m1210 625l-1 39 154 2c0 0-9.8-27.6-12-42z" />
      <path id="pol-64" class="pol-64" d="m1212 567v42h137c0 0-9.2-28.2-6-39z" />
      <path id="pol-65" class="pol-65" d="m1214 502v49l128 2-1-49z" />
      <path
        id="pol-66"
        class="pol-66"
        d="m1352 269l-21 4 17 83 21-5zm5 136l16 92-1 54 27-3-7-55-14-91z"
      />
      <path id="pol-67" class="pol-67" d="m1217 423l-2 50 139 3-11-50z" />
      <path
        id="pol-68"
        class="pol-68"
        d="m1179 463h21l2-141-7-1-1-12h40c0 0 39.9-3.9 70-38 0 0 32.9-22.5 49-13l-6-19c0 0-0.2-15.5-16-17 0 0-24 12.3-41 33 0 0-31.8 29.7-49 31 0 0-47.9-2.2-53 3l-2 34-4 1z"
      />
      <path id="pol-69" class="pol-69" d="m1220 327l-3 81h41v-85z" />
      <path id="pol-70" class="pol-70" d="m1301 296l17 95-44-2-1 21h69l-26-127z" />
    </svg>

    <!-- Popup Informativo -->
    <transition name="popup">
      <div
        v-if="popup.show"
        class="info-popup"
        :style="{ top: popup.y + 'px', left: popup.x + 'px' }"
        @click.stop="!isDragging && resetZoom()"
      >
        <div class="popup-header">
          <strong>{{ getLabel(popup.id) }}</strong>
          <span class="close-btn">✕</span>
        </div>
      </div>
    </transition>

    <!-- Contenedor sticky div bottom -->
    <div class="map-bottom-bar">
      <!-- Popup de Búsqueda -->
      <transition name="popup">
        <div v-if="!isZoomed" class="search-popup">
          <div class="popup-header">
            <strong>Buscar</strong>
          </div>
          <div class="popup-body">
            <div class="radio-group">
              <label>
                <input type="radio" v-model="searchType" value="poligono" />
                Polígono
              </label>
              <label>
                <input type="radio" v-model="searchType" value="espacios" />
                Espacios Comunes
              </label>
            </div>
            <form class="search-container" @submit.prevent="performSearch">
              <div v-if="searchType === 'poligono'" class="search-input">
                <input
                  type="text"
                  v-model="poligonoNumber"
                  @input="handlePoligonoInput"
                  placeholder="Número de polígono"
                />
              </div>
              <div v-if="searchType === 'espacios'" class="search-input">
                <select v-model="selectedEspacio">
                  <option value="bkb">Cancha de Básquetbol</option>
                  <option value="swimmingpool">Piscina</option>
                  <option value="club-house">Casa Club</option>
                  <option value="soccer">Cancha de Fútbol</option>
                </select>
              </div>
              <button type="submit" class="search-btn" title="Buscar">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="11" cy="11" r="8" stroke="currentColor" stroke-width="2" />
                  <path
                    d="m21 21-4.35-4.35"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </transition>

      <!-- Controles del mapa -->
      <div class="map-controls">
        <button
          v-if="popup.show"
          @click="goToSelectedPolygon"
          class="control-btn up-btn"
          title="Ir al polígono seleccionado"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" />
            <circle cx="12" cy="12" r="2" fill="currentColor" />
            <path d="M12 2v4M12 18v4M2 12h4M18 12h4" stroke="currentColor" stroke-width="2" />
          </svg>
        </button>
        <button v-if="isZoomed" @click="resetZoom" class="control-btn locate" title="Centrar mapa">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="10" cy="10" r="6" stroke="currentColor" stroke-width="2" fill="none" />
            <path d="M14 14L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            <!-- Casa en el centro -->
            <path d="M8 9 L10 7 L12 9 L12 11 L8 11 Z" fill="currentColor" />
            <path d="M9.5 10 L10.5 10 M10 9 L10 10" stroke="white" stroke-width="0.5" />
          </svg>
        </button>
        <button @click="zoomIn" class="control-btn zoom-in-btn" title="Acercar">+</button>
        <button @click="zoomOut" class="control-btn zoom-out-btn" title="Alejar">−</button>
      </div>
    </div>
  </div>
</template>
<!-- eslint-enable max-len -->

<script setup>
import { onMounted, ref } from "vue";

// Referencias al DOM
const svgRef = ref(null);
const containerRef = ref(null);

// Dimensiones originales del SVG
const ORIGINAL_VB = { x: 0, y: 0, w: 1605, h: 1249 };
const viewBox = ref(`${ORIGINAL_VB.x} ${ORIGINAL_VB.y} ${ORIGINAL_VB.w} ${ORIGINAL_VB.h}`);

// Estado del Popup
const popup = ref({
  show: false,
  id: "",
  x: 0,
  y: 0,
});
let popupSvgX = 0;
let popupSvgY = 0;

// Estado del Buscador
const searchType = ref("poligono");
const poligonoNumber = ref("");
const selectedEspacio = ref("");

const handlePoligonoInput = (event) => {
  let value = event.target.value;
  value = value.replace(/\D/g, ""); // Eliminar cualquier carácter no numérico
  if (value === "") {
    poligonoNumber.value = "";
    return;
  }
  let num = parseInt(value, 10);

  if (num > 70) num = 70;
  if (num < 1) num = 1;

  poligonoNumber.value = num.toString();
};

// Estado de zoom y arrastre
const isZoomed = ref(false);
let isDragging = false;
let dragStart = { x: 0, y: 0 };
let initialViewBox = { x: 0, y: 0, w: 0, h: 0 };
const justDragged = ref(false);
let touchZoom = { active: false, initialDistance: 0, initialViewBox: null };

// Función para zoom con rueda del mouse
function handleWheel(e) {
  e.preventDefault();
  const zoomFactor = e.deltaY > 0 ? 1.1 : 0.9;
  const [x, y, w, h] = viewBox.value.split(" ").map(Number);
  const newW = w * zoomFactor;
  const newH = h * zoomFactor;
  let finalX, finalY, finalW, finalH;
  if (zoomFactor > 1 && newW >= ORIGINAL_VB.w) {
    finalX = ORIGINAL_VB.x;
    finalY = ORIGINAL_VB.y;
    finalW = ORIGINAL_VB.w;
    finalH = ORIGINAL_VB.h;
  } else {
    finalW = newW;
    finalH = newH;
    finalX = x + (w - finalW) / 2;
    finalY = y + (h - finalH) / 2;
  }
  viewBox.value = `${finalX} ${finalY} ${finalW} ${finalH}`;
  isZoomed.value =
    viewBox.value !== `${ORIGINAL_VB.x} ${ORIGINAL_VB.y} ${ORIGINAL_VB.w} ${ORIGINAL_VB.h}`;
  updatePopupPosition();
}

function zoomToPolygon(pathElement) {
  const { id } = pathElement;
  const bbox = pathElement.getBBox();

  // Padding para que no quede pegado a los bordes
  const pad = 40;
  let vbW = bbox.width + pad * 2;
  let vbH = bbox.height + pad * 2;

  // Mantener la proporción de aspecto (aspect ratio) del contenedor original
  // para que el polígono "cubra la pantalla" sin deformarse ni dejar espacios en blanco
  const aspectRatio = ORIGINAL_VB.w / ORIGINAL_VB.h;

  if (vbW / vbH > aspectRatio) {
    vbH = vbW / aspectRatio;
  } else {
    vbW = vbH * aspectRatio;
  }

  // Establecer seguridad por si el polígono es microscópico
  vbW = Math.max(100, vbW);
  vbH = Math.max(100, vbH);

  // Calcular nuevas coordenadas X e Y para centrar el viewBox en el polígono
  const vbX = bbox.x + bbox.width / 2 - vbW / 2;
  const vbY = bbox.y + bbox.height / 2 - vbH / 2;

  // Aplicar el nuevo viewBox (CSS transition se encargará de la animación)
  viewBox.value = `${vbX} ${vbY} ${vbW} ${vbH}`;

  // Ocultar popup mientras hace la transición de zoom
  popup.value.show = false;
  popup.value.id = id;

  // Marcar como zoomed
  isZoomed.value = true;

  // Mostrar popup justo cuando termine de hacer zoom (500ms = duración del CSS)
  setTimeout(() => {
    const rect = pathElement.getBoundingClientRect();
    const containerRect = containerRef.value.getBoundingClientRect();

    // Posicionar relativo al contenedor
    popup.value.x = rect.left - containerRect.left + rect.width / 2;
    popup.value.y = rect.top - containerRect.top + rect.height / 2;

    // Guardar coordenadas SVG para mantener posición durante drag
    popupSvgX = bbox.x + bbox.width / 2;
    popupSvgY = bbox.y + bbox.height / 2;

    popup.value.show = true;
  }, 550);
}

function findLabelPoint(path, bbox, centerX, centerY, svg) {
  if (!svg || typeof path.isPointInFill !== "function") {
    return { x: centerX, y: centerY };
  }

  const point = svg.createSVGPoint();
  point.x = centerX;
  point.y = centerY;

  if (path.isPointInFill(point)) {
    return { x: centerX, y: centerY };
  }

  const maxLayers = 12;
  const stepX = Math.max(6, bbox.width / 12);
  const stepY = Math.max(6, bbox.height / 12);
  /* eslint-disable no-continue */
  for (let layer = 1; layer <= maxLayers; layer += 1) {
    for (let dx = -layer; dx <= layer; dx += 1) {
      for (let dy = -layer; dy <= layer; dy += 1) {
        const isEdge = Math.abs(dx) === layer || Math.abs(dy) === layer;
        if (!isEdge) continue;

        const candidateX = centerX + dx * stepX;
        const candidateY = centerY + dy * stepY;
        if (
          candidateX < bbox.x ||
          candidateX > bbox.x + bbox.width ||
          candidateY < bbox.y ||
          candidateY > bbox.y + bbox.height
        ) {
          continue;
        }

        point.x = candidateX;
        point.y = candidateY;

        if (path.isPointInFill(point)) {
          return { x: candidateX, y: candidateY };
        }
      }
    }
  }
  /* eslint-enable no-continue */

  return { x: centerX, y: centerY };
}

onMounted(() => {
  const paths = svgRef.value.querySelectorAll("path");

  paths.forEach((path) => {
    // 1. Inyectar el número de ID como texto en el centro del polígono
    if (!path.classList.contains("no-label")) {
      const bbox = path.getBBox();
      const text = document.createElementNS("http://www.w3.org/2000/svg", "text");

      // Calcular centro
      const centerX = bbox.x + bbox.width / 2;
      const centerY = bbox.y + bbox.height / 2;
      const labelPoint = findLabelPoint(path, bbox, centerX, centerY, svgRef.value);

      // Ajustar tamaño de fuente dinámicamente para que quepa dentro del polígono
      const fontSize = Math.max(8, Math.min(14, bbox.width * 0.4, bbox.height * 0.8));

      text.setAttribute("x", labelPoint.x);
      text.setAttribute("y", labelPoint.y);
      text.setAttribute("text-anchor", "middle");
      text.setAttribute("dominant-baseline", "central");
      text.setAttribute("fill", "white");
      text.setAttribute("font-size", `${fontSize}px`);
      text.setAttribute("font-weight", "bold");
      text.setAttribute("font-family", "system-ui, sans-serif");
      text.setAttribute("pointer-events", "none"); // Para que los clicks pasen al path
      text.style.textShadow = "1px 1px 2px rgba(0,0,0,0.6)"; // Sombra para legibilidad

      // Extraer solo el número (ej: "pol-1" -> "1")
      text.textContent = path.id.replace("pol-", "");

      svgRef.value.appendChild(text);
    }

    if (!path.classList.contains("no-show")) {
      // 2. Agregar evento de click para hacer Zoom
      path.addEventListener("click", (e) => {
        e.stopPropagation(); // Evitar que se propague al fondo y resetee
        zoomToPolygon(path);
      });
    }
  });

  // Funciones para arrastre (panning)
  function startDrag(e) {
    if (!isZoomed.value) return;
    isDragging = true;
    dragStart.x = e.clientX;
    dragStart.y = e.clientY;
    const [x, y, w, h] = viewBox.value.split(" ").map(Number);
    initialViewBox = { x, y, w, h };
    containerRef.value.classList.add("dragging");
    e.preventDefault();
  }

  function drag(e) {
    if (!isDragging || !isZoomed.value) return;
    const dx = (e.clientX - dragStart.x) * (initialViewBox.w / containerRef.value.clientWidth);
    const dy = (e.clientY - dragStart.y) * (initialViewBox.h / containerRef.value.clientHeight);
    const newX = initialViewBox.x - dx;
    const newY = initialViewBox.y - dy;
    viewBox.value = `${newX} ${newY} ${initialViewBox.w} ${initialViewBox.h}`;
    updatePopupPosition();
  }

  function stopDrag() {
    isDragging = false;
    containerRef.value.classList.remove("dragging");
    justDragged.value = true;
    setTimeout(() => {
      justDragged.value = false;
    }, 100);
  }

  // Event listeners para mouse
  containerRef.value.addEventListener("mousedown", startDrag);
  containerRef.value.addEventListener("mousemove", drag);
  containerRef.value.addEventListener("mouseup", stopDrag);
  containerRef.value.addEventListener("mouseleave", stopDrag);

  // Event listeners para touch
  containerRef.value.addEventListener("touchstart", (e) => {
    if (e.touches.length === 2) {
      touchZoom.active = true;
      const touch1 = e.touches[0];
      const touch2 = e.touches[1];
      touchZoom.initialDistance = Math.hypot(touch1.clientX - touch2.clientX, touch1.clientY - touch2.clientY);
      const [x, y, w, h] = viewBox.value.split(" ").map(Number);
      touchZoom.initialViewBox = { x, y, w, h };
      e.preventDefault();
    } else if (e.touches.length === 1 && isZoomed.value) {
      const touch = e.touches[0];
      startDrag({ clientX: touch.clientX, clientY: touch.clientY });
      e.preventDefault();
    }
  });
  containerRef.value.addEventListener("touchmove", (e) => {
    if (touchZoom.active && e.touches.length === 2) {
      const touch1 = e.touches[0];
      const touch2 = e.touches[1];
      const currentDistance = Math.hypot(touch1.clientX - touch2.clientX, touch1.clientY - touch2.clientY);
      const zoomFactor = currentDistance / touchZoom.initialDistance;
      const newW = touchZoom.initialViewBox.w / zoomFactor;
      const newH = touchZoom.initialViewBox.h / zoomFactor;
      let finalW = Math.max(100, newW);
      let finalH = Math.max(100, newH);
      let finalX = touchZoom.initialViewBox.x + (touchZoom.initialViewBox.w - finalW) / 2;
      let finalY = touchZoom.initialViewBox.y + (touchZoom.initialViewBox.h - finalH) / 2;
      if (finalW > ORIGINAL_VB.w) {
        finalW = ORIGINAL_VB.w;
        finalH = ORIGINAL_VB.h;
        finalX = ORIGINAL_VB.x;
        finalY = ORIGINAL_VB.y;
      }
      viewBox.value = `${finalX} ${finalY} ${finalW} ${finalH}`;
      isZoomed.value = viewBox.value !== `${ORIGINAL_VB.x} ${ORIGINAL_VB.y} ${ORIGINAL_VB.w} ${ORIGINAL_VB.h}`;
      updatePopupPosition();
      e.preventDefault();
    } else if (!touchZoom.active && isDragging) {
      const touch = e.touches[0];
      drag({ clientX: touch.clientX, clientY: touch.clientY });
      e.preventDefault();
    }
  });
  containerRef.value.addEventListener("touchend", (e) => {
    if (touchZoom.active) {
      touchZoom.active = false;
    } else if (isDragging) {
      stopDrag();
    }
  });
});

function updatePopupPosition() {
  if (!popup.value.show) return;
  const containerRect = containerRef.value.getBoundingClientRect();
  const [vbX, vbY, vbW, vbH] = viewBox.value.split(" ").map(Number);
  popup.value.x = ((popupSvgX - vbX) / vbW) * containerRect.width;
  popup.value.y = ((popupSvgY - vbY) / vbH) * containerRect.height;
}

function zoomIn() {
  const [x, y, w, h] = viewBox.value.split(" ").map(Number);
  const newW = w * 0.8;
  const newH = h * 0.8;
  const newX = x + (w - newW) / 2;
  const newY = y + (h - newH) / 2;
  viewBox.value = `${newX} ${newY} ${newW} ${newH}`;
  isZoomed.value = true;
  updatePopupPosition();
}

function zoomOut() {
  viewBox.value = `${ORIGINAL_VB.x} ${ORIGINAL_VB.y} ${ORIGINAL_VB.w} ${ORIGINAL_VB.h}`;
  isZoomed.value = false;
  updatePopupPosition();
}

function goToSelectedPolygon() {
  if (!popup.value.show) return;
  const pathElement = svgRef.value.querySelector(`#${popup.value.id}`);
  if (pathElement) {
    zoomToPolygon(pathElement);
  }
}

function resetZoom() {
  viewBox.value = `${ORIGINAL_VB.x} ${ORIGINAL_VB.y} ${ORIGINAL_VB.w} ${ORIGINAL_VB.h}`;
  popup.value.show = false;
  isZoomed.value = false;
}

function performSearch() {
  let targetId = "";
  if (searchType.value === "poligono") {
    const num = parseInt(poligonoNumber.value.trim());
    if (num >= 1 && num <= 70) {
      targetId = `pol-${num}`;
    }
  } else if (searchType.value === "espacios") {
    targetId = selectedEspacio.value;
  }
  if (targetId) {
    const pathElement = svgRef.value.querySelector(`#${targetId}`);
    if (pathElement) {
      zoomToPolygon(pathElement);
      // Close the popup after searching
      popup.value.show = false;
    }
  }
}

function handleBackgroundClick() {
  if (justDragged.value) return;
  resetZoom();
}

function isConvertibleToNumber(value) {
  return value !== null && value !== "" && !Number.isNaN(Number(value));
}

function getLabel(id) {
  const labels = {
    bkb: "Cancha de Básquetbol",
    swimmingpool: "Piscina",
    "club-house": "Casa Club",
    soccer: "Cancha de Fútbol",
  };

  const num = id.replace("pol-", "");
  if (isConvertibleToNumber(num)) {
    return `Polígono ${num}`;
  }
  return labels[id] || "Desconocido";
}
</script>

<style scoped>
.map-container {
  position: relative;
  inset: 0;
  width: 100vw;
  height: 100dvh;
  margin: 0;
  padding: 0;
  background-color: #f8f9fa;
  overflow: hidden;
  z-index: 1;
  cursor: default;
}

.map-container.zoomed {
  cursor: grab;
}

.map-container.zoomed.dragging {
  cursor: grabbing;
}

.map-svg {
  width: 100%;
  height: 100%;
  /* Transición suave al cambiar el atributo viewBox */
  transition: viewBox 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

/* Estilos del Popup */
.info-popup {
  position: absolute;
  transform: translate(-50%, -50%);
  background: #374151;
  padding: 0;
  border-radius: 16px;
  box-shadow:
    0 20px 40px rgba(0, 0, 0, 0.15),
    0 8px 16px rgba(0, 0, 0, 0.1);
  min-width: 200px;
  z-index: 50;
  font-family:
    system-ui,
    -apple-system,
    sans-serif;
  cursor: pointer;
  border: 1px solid rgba(226, 232, 240, 0.5);
  backdrop-filter: blur(10px);
  overflow: hidden;
  transition:
    box-shadow 0.3s ease,
    transform 0.3s ease;
}

.info-popup:hover {
  box-shadow:
    0 25px 50px rgba(0, 0, 0, 0.2),
    0 12px 20px rgba(0, 0, 0, 0.12);
  transform: translate(-50%, -50%) translateY(-4px);
}

.popup-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #374151;
  color: white;
  padding: 14px 18px;
  border-radius: 16px 16px 0 0;
  font-size: 1.05rem;
  font-weight: 600;
  letter-spacing: 0.3px;
  position: relative;
}

.popup-header::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0) 0%,
    rgba(255, 255, 255, 0.3) 50%,
    rgba(255, 255, 255, 0) 100%
  );
}

.close-btn {
  cursor: pointer;
  font-size: 1rem;
  opacity: 0.7;
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
  padding: 4px 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  margin-left: 12px;
  width: 28px;
  height: 28px;
}

.close-btn:hover {
  opacity: 1;
  background: rgba(255, 255, 255, 0.1);
  transform: rotate(90deg);
}

.popup-body {
  padding: 18px;
  font-size: 0.95rem;
  color: #475569;
  line-height: 1.6;
  background: #ffffff;
  border-radius: 1rem;
}

.popup-body p {
  margin: 0 0 12px 0;
  font-weight: 500;
}

.popup-body p:last-child {
  margin-bottom: 0;
}

.radio-group {
  display: flex;
  gap: 16px;
  margin-bottom: 12px;
}

.radio-group label {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  font-weight: 500;
  color: #334155;
}

.radio-group input[type="radio"] {
  margin: 0;
}

.search-container {
  display: flex;
  gap: 12px;
  align-items: flex-end;
}

.search-input {
  flex: 1;
}

.search-input input,
.search-input select {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  background: #ffffff;
  color: #334155;
}

.search-input input:focus,
.search-input select:focus {
  outline: none;
  border-color: #6b7280;
  box-shadow: 0 0 0 3px rgba(107, 114, 128, 0.1);
}

.search-btn {
  width: auto;
  padding: 10px;
  background: linear-gradient(135deg, #6b7280 0%, #374151 100%);
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.search-btn:hover {
  background: linear-gradient(135deg, #4b5563 0%, #1f2937 100%);
  transform: translateY(-1px);
}

.badge {
  background: linear-gradient(135deg, #dcfce7 0%, #c7f0d8 100%);
  color: #166534;
  padding: 6px 12px;
  border-radius: 9999px;
  font-size: 0.85rem;
  font-weight: 700;
  border: 1px solid rgba(22, 101, 52, 0.2);
  display: inline-block;
  box-shadow: 0 2px 8px rgba(22, 101, 52, 0.1);
  transition: all 0.3s ease;
}

.badge:hover {
  box-shadow: 0 4px 12px rgba(22, 101, 52, 0.2);
  transform: translateY(-2px);
}

/* Animaciones de entrada/salida del popup */
.popup-enter-active,
.popup-leave-active {
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.popup-enter-from,
.popup-leave-to {
  opacity: 0;
  transform: translate(-50%, -50%) scale(0.6) rotate(-5deg);
}

.a {
  fill: #fff;
}

.green-areas {
  fill: #5a9c5a;
}

.c {
  fill: #d96627;
  stroke: #000;
  stroke-miterlimit: 100;
  stroke-width: 2;
}

.d {
  fill: #212121;
}

.pol-1 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-2 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-3 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-4 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-5 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-6 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-7 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-8 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-9 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-10 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-11 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-12 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-13 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-14 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-15 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-16 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-17 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-18 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-19 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-20 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-21 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-22 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-23 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-24 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-25 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-26 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-27 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-28 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-29 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-30 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-31 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-32 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-33 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-34 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-35 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-36 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-37 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-38 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-39 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-40 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-41 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-42 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-43 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-44 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-45 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-46 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-47 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-48 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-49 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-50 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-51 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-52 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-53 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-54 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-55 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-56 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-57 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-58 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-59 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-60 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-61 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-62 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-63 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-64 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-65 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-66 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-67 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-68 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-69 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

.pol-70 {
  fill: #374151;
  stroke: #fff;
  stroke-width: 1px;
}

/* Interacciones */
.map-svg path {
  cursor: pointer;
  transition: filter 0.2s;
}

.map-svg path:hover {
  filter: brightness(1.15);
}

/* Barra inferior del mapa */
.map-bottom-bar {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: end;
  padding: clamp(12px, 3vh, 24px);
  padding-bottom: calc(clamp(12px, 3vh, 1000px) + env(safe-area-inset-bottom, 0px));
  pointer-events: none;
  z-index: 200;
}

/* Popup de Búsqueda */
.search-popup {
  grid-column: 2;
  width: clamp(260px, 72vw, 300px);
  pointer-events: auto;
  box-shadow:
    0 20px 40px rgba(0, 0, 0, 0.15),
    0 8px 16px rgba(0, 0, 0, 0.1);
  border-radius: 16px;
  transition:
    box-shadow 0.3s ease,
    transform 0.3s ease;
  border: 1px solid rgba(226, 232, 240, 0.5);
  backdrop-filter: blur(10px);
}

/* Controles del mapa */
.map-controls {
  grid-column: 3;
  justify-self: right;
  margin-left: clamp(8px, 2vw, 16px);
  display: flex;
  flex-direction: column;
  gap: 8px;
  pointer-events: auto;
}

.control-btn {
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 8px;
  background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  color: #334155;
  font-size: 20px;
  font-weight: bold;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.control-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
}

.control-btn:active {
  transform: translateY(0);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

.locate {
  background: linear-gradient(135deg, #6b7280 0%, #374151 100%);
  color: white;
}

.locate:hover {
  background: linear-gradient(135deg, #4b5563 0%, #1f2937 100%);
}
</style>
