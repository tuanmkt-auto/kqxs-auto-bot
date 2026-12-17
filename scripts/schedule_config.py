#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
TUẤN AI — Cấu hình Lịch Mở Thưởng 3 Miền & Vietlott theo Thứ trong Tuần.
Python weekday(): 0 = Thứ 2, 1 = Thứ 3, 2 = Thứ 4, 3 = Thứ 5, 4 = Thứ 6, 5 = Thứ 7, 6 = Chủ Nhật.
"""

import datetime as dt
from typing import Dict, List

WEEKDAY_VN: Dict[int, str] = {
    0: "Thứ 2",
    1: "Thứ 3",
    2: "Thứ 4",
    3: "Thứ 5",
    4: "Thứ 6",
    5: "Thứ 7",
    6: "Chủ Nhật",
}

STATION_SCHEDULE: Dict[str, Dict[int, List[str]]] = {
    "mb": {wd: ["Miền Bắc"] for wd in range(7)},
    "mn": {
        0: ["TP. HCM", "Đồng Tháp", "Cà Mau"],
        1: ["Bến Tre", "Vũng Tàu", "Bạc Liêu"],
        2: ["Đồng Nai", "Cần Thơ", "Sóc Trăng"],
        3: ["Tây Ninh", "An Giang", "Bình Thuận"],
        4: ["Vĩnh Long", "Bình Dương", "Trà Vinh"],
        5: ["TP. HCM", "Long An", "Bình Phước", "Hậu Giang"],
        6: ["Tiền Giang", "Kiên Giang", "Đà Lạt"],
    },
    "mt": {
        0: ["Phú Yên", "Huế"],
        1: ["Đắk Lắk", "Quảng Nam"],
        2: ["Đà Nẵng", "Khánh Hòa"],
        3: ["Bình Định", "Quảng Trị", "Quảng Bình"],
        4: ["Gia Lai", "Ninh Thuận"],
        5: ["Đà Nẵng", "Quảng Ngãi", "Đắk Nông"],
        6: ["Kon Tum", "Huế", "Khánh Hòa"],
    },
}

# Mega 6/45 quay Thứ 4 (2), Thứ 6 (4), Chủ Nhật (6)
# Power 6/55 quay Thứ 3 (1), Thứ 5 (3), Thứ 7 (5)
VIETLOTT_SCHEDULE: Dict[int, List[str]] = {
    0: [],
    1: ["power655"],
    2: ["mega645"],
    3: ["power655"],
    4: ["mega645"],
    5: ["power655"],
    6: ["mega645"],
}


def get_stations_for_date(region: str, target_date: dt.date) -> List[str]:
    reg = region.lower()
    if reg == "mb":
        return ["Miền Bắc"]
    return list(STATION_SCHEDULE.get(reg, {}).get(target_date.weekday(), []))


def get_vietlott_games_for_date(target_date: dt.date) -> List[str]:
    return list(VIETLOTT_SCHEDULE.get(target_date.weekday(), []))


def is_valid_station_for_date(region: str, station: str, target_date: dt.date) -> bool:
    expected = get_stations_for_date(region, target_date)
    return not expected or station in expected


def weekday_label_vn(target_date: dt.date) -> str:
    return WEEKDAY_VN.get(target_date.weekday(), "")
