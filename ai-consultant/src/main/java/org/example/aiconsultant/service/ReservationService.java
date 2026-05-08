package org.example.aiconsultant.service;

import org.example.aiconsultant.mapper.ReservationMapper;
import org.example.aiconsultant.pojo.Reservation;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class ReservationService {
    @Autowired
    private ReservationMapper reservationMapper;

    //添加预约方法
    public void insert(Reservation reservation){
        reservationMapper.insert(reservation);
    }

    //查询预约信息 方法
    public Reservation selectByPhone(String phone){
        return reservationMapper.selectByPhone(phone);
    }
}
