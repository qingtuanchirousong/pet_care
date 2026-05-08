package org.example.aiconsultant.mapper;

import org.apache.ibatis.annotations.Insert;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Select;
import org.example.aiconsultant.pojo.Reservation;

@Mapper
public interface ReservationMapper {
    @Insert("insert into volunteer.reservation(id,name,phone,gender,communication_time,province,estimated_score) values(#{id},#{name},#{phone},#{gender},#{communicationTime},#{province},#{estimatedScore})")
    void insert(Reservation reservation);

    @Select("select * from volunteer.reservation where phone=#{phone}")
    Reservation selectByPhone(String phone);
}
