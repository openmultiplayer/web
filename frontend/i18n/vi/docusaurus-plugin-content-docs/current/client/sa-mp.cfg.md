---
title: sa-mp.cfg
sidebar_label: sa-mp.cfg
description: Tệp cấu hình client của SA-MP.
tags: ["client", "configuration"]
---

## Mô Tả

sa-mp.cfg là tệp cấu hình của client cho phép bạn thay đổi các cài đặt liên quan đến SA-MP. Tệp này được tìm thấy trong thư mục `Document\GTA San Andreas User Files\SAMP` dưới tài khoản người dùng Windows của bạn. Bạn có thể chỉnh sửa tệp này bằng trình soạn thảo văn bản như Notepad.

## Các Tùy Chọn

| Tùy Chọn            | Mô Tả                                                                                                                                                                                                                                                                                                         |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **pagesize**        | Cho phép người chơi đặt số dòng hiển thị trong cửa sổ chat. Có thể đặt từ 10 đến 20 dòng. Mặc định là 10 dòng. Tùy chọn này có thể được đặt trong trò chơi bằng lệnh /pagesize ở phía client.                                                                                                                 |
| **fpslimit**        | Cho phép người chơi đặt giới hạn [FPS](https://en.wikipedia.org/wiki/Frame_rate) cụ thể khi tùy chọn giới hạn khung hình được bật trong menu GTA:SA. Giá trị được chấp nhận là từ 20 đến 90. Mặc định do SA-MP đặt là 50. Tùy chọn này có thể được thay đổi trong trò chơi bằng lệnh /fpslimit ở phía client. |
| **disableheadmove** | Tùy chọn này điều khiển việc di chuyển đầu của người chơi theo hướng mà họ đang nhìn. 1 tắt chuyển động đầu, 0 bật chuyển động. Tùy chọn này có thể được bật/tắt trong trò chơi bằng lệnh /headmove ở phía client.                                                                                            |
| **timestamp**       | Cho phép người chơi hiển thị dấu thời gian địa phương bên cạnh các tin nhắn chat. 1 bật dấu thời gian, 0 tắt dấu thời gian. Có thể bật/tắt trong trò chơi bằng lệnh /timestamp ở phía client.                                                                                                                 |
| **ime**             | Điều khiển việc cửa sổ chat hỗ trợ chỉnh sửa văn bản Input Method và chuyển đổi ngôn ngữ. 1 bật IME, 0 tắt IME.                                                                                                                                                                                               |
| **multicore**       | Chuyển đổi việc client SA-MP sử dụng nhiều lõi CPU khi chạy. Mặc định là 1 (SỬ DỤNG nhiều lõi CPU). Đặt thành 0 nếu bạn gặp vấn đề với chuột.                                                                                                                                                                 |
| **directmode**      | Cho phép người chơi gặp vấn đề với việc vẽ văn bản chat sử dụng chế độ vẽ văn bản trực tiếp đến màn hình chậm hơn. 0 để tắt, 1 để bật.                                                                                                                                                                        |
| **audiomsgoff**     | Nếu tùy chọn này được đặt thành 1, sẽ không có tin nhắn 'Audio Stream: \[URL\]' hiển thị trong cửa sổ chat khi server phát một luồng âm thanh. Tùy chọn này có thể được bật/tắt trong trò chơi bằng lệnh /audiomsg ở phía client.                                                                             |
| **audioproxyoff**   | Nếu tùy chọn này được đặt thành 1 và có một máy chủ proxy được thiết lập trong Tùy chọn Internet của Windows, máy chủ proxy sẽ không được sử dụng khi phát luồng âm thanh trong SA-MP.                                                                                                                        |
| **nonametagstatus** | Nếu tùy chọn này được đặt thành 0, người chơi sẽ thấy biểu tượng đồng hồ cát bên cạnh nhãn tên của các người chơi khác khi họ bị dừng lại. Điều này được bật (0) theo mặc định. Tùy chọn này có thể được thay đổi trong trò chơi bằng lệnh /nametagstatus ở phía client.                                      |
| **fontface**        | Cho phép bạn thay đổi font của chat, hộp thoại và bảng điểm. _Ví dụ: fontface="Comic Sans MS"_. Không được hỗ trợ chính thức và có thể gây ra vấn đề.                                                                                                                                                         |
| **fontweight**      | Tùy chọn này chuyển đổi việc font chat của bạn có đậm hay không. **0 = ĐẬM (mặc định) và 1 = BÌNH THƯỜNG.**                                                                                                                                                                                                   |
| **nohudscalefix** | Bật hoặc tắt tính năng sửa tỷ lệ radar. Bạn cũng có thể thay đổi tùy chọn này trong trò chơi bằng lệnh phía client /hudscalefix. |
