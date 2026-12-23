
/* ============================================================
   EXAMPOLL — data-driven college discovery + admission platform
   Backed by Supabase (Postgres + Auth). Colleges, courses and
   enquiries live in real database tables; admin login uses
   Supabase Auth. See the SQL setup script provided separately
   for the schema and Row Level Security policies this expects.
============================================================ */

const GRADIENTS = [
  'linear-gradient(135deg,#4A1FA8,#6A14C4)',
  'linear-gradient(135deg,#0F172A,#6A14C4)',
  'linear-gradient(135deg,#5710A3,#8F3FE0)',
  'linear-gradient(135deg,#3D1A9E,#7A2BC8)',
  'linear-gradient(135deg,#6A14C4,#8F3FE0)'
];
const LOGO_FULL = "data:image/webp;base64,UklGRjhWAABXRUJQVlA4WAoAAAAQAAAAKwEAxwAAQUxQSFQ1AAAB/yckSPD/eGtEpO4TECPJjRvtAPB9i/wTFvjoIojo/wToHEBvs34ls7Wg6lZmqrt7kKrq3v6lPFMp/kMTF6yL0BLscUOIURKAzgGNDXYr2uCjMNRky1aEASQkJAuhCCtCSLYtDVZVpqDCrqQiukNJVdh2LJRfmRBjRwRkhGKUB5xZFdEbNkSRkxQNmCxE42fbjyqQbT80g67b2sQ7PmBRmRJsrBlmVNEtVVVt5XMLqeG1eQegr43F3A16QZoAvXyL4aBtJEly+MPu+W6PQERMgNu+6yN7j0sFq96kW/SnKrcVnM0nXXvbIfTwgOERBU0zsrOgVJmVZWutd9qkIUMIqrQz2zpPqxlUqpC0WO6WSIc6HW364ZCRM3P3l3LlCGW2xuZ16bt8QeWh3+3/FEmSbevz/ZlHZDUO84w0sxhExj9gSWtpzEvlJTEzMzMviZmZYZin+Smmzq6sjAj7fQU3s/DItTIXChExAd6w/X8npf2/6/F8vd8zW1h26Sy9I01QsGANKPYW0+yJPT0xvffEFNOTT2JMVWPX2HvvXbGgYKcKCMjClpl5v1/PGzO7oK7wuRkRE8D/4yyshnenGu7+/wkyC8HceQdlwkzbf5akgeq00NBvUOuAYYMb6xuDJZTaO8vZ5jVr31y6ZlM5AwhpYttzlgSA/jvs+8lfjx85tLne2JpdG5Ytfe2NF6f0BwiJbZdJyoH+u07fadzoIQbgeY4DBrnKBQqJAFa/vviZZ59eAwSib1cpkEEyaa89dhnTADHLMEkCgbFpypG7g8sSg/aVzzx6/5NdEJRvN5nFSMvkAw+c2QhZBpJEz+1GTSHAPeZKU8iW3HztC2tQYttDEpEwd8H+s4vkmZvElhrMgJCo7e6gEODpu265F8y0nWNJBuM+ePisZspZCPTY3R2hQEgz9xx3QJIAXOAxD0W6nvreJCDRdoxSqN/pE0cOJispyOjWPbosBIA8zbrdpSWzkCZpAPAsd8ksOoDHWEh93fkfaIBU2ykKoumkYxeEvOIykGp49CQB2Lh61Ztvrnvy2ube3ZOdZZY0tjT2HTxweGv/1lYBeSWaUVOxK7rfelwjsu0RBWg45T6nlCeGg8DdZQlkb7z60uJX165eVWLrWr/W4WMnTpgyNoFK5iYhVcpdJfd7TyhA0PZGiDSd+Pk96aAhzSMiq5Q6uty9c9Uz99y3bHMHgAJycLyWBCJ6BCj2HbHz3N3GNRBLMQQBlFWff/bDRdy2KwwvHnLqTJUtKHequ7qi+4q7fnDPE20AZri7AwJR08EBJAmPDtTPnr/H9OHkFTMgeh7CbifvR5S2G6SM+R/fhRJJUMTBPXVfe/mpMwSY3AHMhbuzpSYg4iDJIzB97kEf6E+WIxB0sf9Jc8hsO8Fyxhy9L51uIHM8qk7tN546PgFLPDpmitGpNhXr+tQnqTzmpU2bSh6pVpDHCDJ5Tjr28I/NSulQIhS8i/0O7Qu2PWA0HnZYQ9nlAEYW6nnh6qsMLAlCJjKgvqVpxJjRrcMHNRQbi8FwPLa3dWxYsXr58tfWrisBCTGCzPJIYZdjDh9NlwIQ8srAo/Yg1zafZex4+NCYBXmVe2jgzotfBIUgFCwCIyZMnDZp9NB+YmtvXrbkxWdferENTB5BUg5jjzt2GqUITpIx84jBaNtOCen8XSgHgTueJ4XK5X8vQhIhJAb023mnXaYPb6bavfPt9g3rNpXKmSxJi30GtjT2rTdRvfqNp+65bzmQeHQwyxh+6OemFz2PjlTRbtPIbRvOApP36ZcRRFUeQtuVfwmQ5mUlAZLWI/+x95AmARvbVi17/eXXV67dnGe5R0AyS0Ofwa1jx44bNay5Eeh86/Eb71pWJiEDLFRoOnkxxcyFhYwpcxK3C5ty5s9iAwoodXV4+bK9QCGWFfKMabvNHx8Brr7zTW+4fGVHX6Jp060bO236rCkTBay794YHXsQEYAFazlrkXe2lClJeP7sV30YTzTMH50QmEXS4330ABM89kMf6w49uAai89R/++jLNENiYYSEBOcC4Kfsu2NGA1+699GYnGKAAI39b9o4SECrsOAZsG0xiws6UQ0AmLr7qk31IAiSxwphjDm0HNi6+5a4EmOR0NcvLpDxCv5mH7D+xD7Q98e++kApQAfa61T0H5Awfx7a4M2YcbkRA1nX95zhIRFAXu398xwhdT93+0NtAkb0xZ1Ayz6GwzzHzxoE/8+nBEAAswGdXoggoNo1P47aWckY35QgIZfCW34YgTPiCE4cDa264cQMouHfmDEtEmLj/h+fJ/fEzGpABBDHzIQoOhIrG1bu2qeTJ2EJmApDX/PNfkxgWYL8vdkL5jYvuBCWeRf4DBmU07X1W2d2f/CgkAkhZdOfbFh2I9E/RthR9hpKTA1jxzJ9dRpDAzIs6ofLoRY9CUF7hvRqsgh15W5d75fIZEABCqDz6KgJw+jThF6jGwSAi4ME7/4mywwJDf77BnbsveBWMLPJelkX46L3uvuF79QQBEV5bROIg0ZJyURZHD4DAISY8sRS5DE54zrP4+IlNKBG9YDCaT37Bc79zdwgARjir0ysoKIEuRhw9QAIO2OZFbXIUmXRZl/ua7zRBInpHJTDg7I3ubV9KCAAh4eDVCFzZbPEFyFiIprP2FRTB2Wtl9NJ/Z0IQvacCzHvIy37ZKALVCbvdZS629/GFJ0EFzaLD+pWYS968R2vmjx4GQfSuSmj5WbniL+xBIlkg4cZtDAo2G3TBCTx3H5sZrNqAEEyahnX8rJkQ6H0TOPSlvLT2OIqcuCuWcHwM4OTK3eIRC7atIfrfJemueBuHPN1nStTyQyAVvbEljLnNO+NPaH7tqwRgUxHYXN6EewUI2xZmfW9Evc6KOUafXZpznnqeRPTWCX3+7CU/5yf+rypTHsXAxFtIdxi2eytoG0LG+Q5pEATJMRoGw+ZHVxDoxU18rdLl7fEhJIB1oXn6OGrpa15d8+p3U7TtkPAS7gAu0hidyOCBMV2zMAv07qGeD7Z3dMSVozEgYeKLLhHTtS8RgMBpPrb/2B99EttW8JzFlUQmkFM2CWfiEGflUoi9m2Dnv24qd3WVjyYBCEx91d2JWr7GrOrm2Okdfngh31aAZZsDNZ1GMxD1TRVWrwGnVxetv3vbs87Odv8JaRUJe/fNDcRzBETd0x4IkrHN+NrKQi5ATjO5Aw3B81WbEb286H/inxe2u3dVrlZQFUXGDcgMh6MJxqjlLpyVZds2UHj7JaIDLkb1weSkBisyRd4XGw/5+X1r/Y1RhBoKTEciFl4cpJRd1mfgLI1sG4auxzGnOvZtcdypw/NNBN4XLQANcz5/1W7dIIpjyR33C9ICR3WVQCzDtgkCD2YBMEu8dRgi0GkeIPj7AyhJBQ11dK+8eaxL3uFnwmneiQdeY5tQ1rKoGAGUN01ARN7Kg+rJeT9VSOhxYMKkcqArXzND3/cO3Davw7cFAn+WQ0S5zSFivHVCTJjzVkMk2Xd/VAqhPOgcHwKiXL59IUg4pGxOzVkNmNNWklcE57YCbpHkmgO7SCoHfKQvIrly4yIgG/RMdOGEOHlSrsjatkQvxTq/yADSOPbewTn4OXt4IHn6TuH8N37snTJ3ZYNnIg+rlxrvcyk5x/WhfeKjD78KZ/4FVzZybC6Cxwmfe8aUDeUyhmfMx7H2xxQHvyg5t4X9bgjw6gOX3bP5v8UcZRVw8BgXwETne1cFmfnckS7nmbwyeCg6v0J2yNiuikId5Vf/98bbBZAAba/g80q9hP03VcoVCJXRO8UQeXqdDRxBcJ7v6tQ77iGhUu/ULsfPcECpd+srNNzgnZUK8sKRRLfXX0zTXYmc4/LOhkwGED0pUNvx3GVyqZhAQb1X3YdRDcs/cGApgUopXz5clvJT9zsaTOdZYOprnpUVBLjMvYZubfAyQRmFocsjacx7JWmH+wegqph+NThVfhqWsMe6/K0ZBM51Y+71K1vJMjMA4VQ/SeQSQRlDdvnMHlde/EgbwWPvoyJfKB1MnSDkR32gkgCdfmsxWGi40/MvkvA+L5i534H71FGJkuj2SaLuZQGY8+EDZxGNe6/73ysoqLeBwY/7pQmgUPgCDsTypnkE4yz3Wwqp3u+wBBonfvBjE42Sm9V6in0VEkjnnbz/QEpYbgWW3fS3JyAJvUoycMEDcXO8aFajpew3qxOh3C8jMcav6Hp7JoH3fwVl0DT/yH3GQxlJ+No+IcCIzzw0J8krMoHn1NF1/SH9IA29hrH3w+7t5U73C6eEPp9rpGZlDonV3+D+dQLbhhIRhh1yyNyh5Hk84t/IAQuCXX/6inslD6Lb6EnwBz4/FhTUO4ih83+6Ju/wl7+xV39GvXGBy93qv46M8f+++s8tsm0EQKYMm7zHEfOa4NtDtaUQIBx1zVr3rnKI9Dwrub/y130FSegNau6/Ji7aAcA+61QbBiQhZVvTQh5Jx+43/K8lmkoMBp/6QMnzjq48B/ceUe7sdO+44+gWSENvoKTAH+KnqAsCqeFgLkIXDJBUGZRFZ4/DPjaOEjKMHsmpGWMaeOKiG18kEN9zELRg6RgFtp0VBEDBoHDU8fP70EkiQLg7mOTVIAkgp8jS6y98CILpvQb9vyO2uZUEGH7Ux2elWcUC1bmHFMjzPCpYCsRyDAEgj/VsfOiC6yAkeq+pgW3uIJj961VDKUczqnMVyJcvX/TKqvUbKqFvy4Dh4yeMHkheMQOInhoLPzsJEnuPbYOLug9ettljmUC1uyUsvvmu516hxw1T58zfZwiVaAI8UvRl580Dvce0rRUcv8i9Y3PZHECZpfH2v9++gXTGzhOGDkiwfPmKpS+8+DaM/dCJM1TJEwBlHWWvPPhh7L21DT7hy3dt9LzTrKpSn936u9sYPn/+3NF1dO9dq1944PYnK+GYM/ZIKgiciscXf78z2+EH/2edUyJ4pWHRjy/hgOMOGgJ57iBwkCWQPXjtVa/x4U/tm4EXKd99ygC2vxUMZv1giXulLbu+ld2/lRO7iGA47WGfc1678vdXnPrggKyBVY0LfwlJjNtboCRAv1Pu2+hPD0y/vRfl9kI9c4FbgHcx9isrTnghKfgbl/7xV/vEYlZiu1whgPb973n6HV0dDcUsrxFg95RQLg+f4F23/O/q1eSmsthuVzAYllwXqcsitQOSYUu9Y8PRCysUKpQJcfsNSAJcWedO95I9hpRWHrck5k4O/k5ozIB8kRDeC6DAVfTUxiCEOhFRqGQEtjsVkGcMdeOOFRPdrIkkauYOvvWKDGgmy5q5Y4XEtglC6t24JacByhRnL0ZCEdjcvXfn1o5LL3ro+Q8GZJkCVKgdMnxrrH72fWoAEgg6RoCtaCs+uln+Pmf8+Nn7gY1wQmaZutauW7Vk4fLVeWbvthgbjDcWP//8i8s3dmRAXdOg8TOmPd/m3rHZj+0oWbR8IBOHfSvlfV+MmsyypZce/Ug/cns3Xe11Yekddy6npx2rAQYs+Pkidz+mQ0H7yTpdnQQCGVktW8IYebGTbcHMn5tiZjck3CFJOPk7p9S5vYtu4OU/PQ9QHDOh7uYOXD7hqNdef3kjMOaEG/2kjgPL+4CDApilXck2QdCqsKTHvKwdj94Z11nRef+8CRi55/xdhzWv3tmF5ZN/Velc/fTnZ/eB4hG74QaJzAIOwFzYUy8xcyrobGBNULf3h2YAWXBR7RXvM/EjXrrpuEECshGVRY1A4KXcXdsCEZDIJVDwSj2UMwJJdtY8vIScYlrDLMayd1bcv08q085l2kImq8BqWY08y9gWzGnKVLecYDVAInuBOCPKmUZbfR1EgiHAAaNS3pT/hUDXPkRzzbL9tgkcEPOJfiwH1cBJn7ykM4LIQl0WASR6Wql0xj/0QIWFDRK4h6setfJ6ZQuQ6sYrdnlo+1dpG6Arx38WWcWjJedcu9rzUqUiCcrmw47x8C6BlWjvASjpBi47j3SriP7FV7DNqhaKvzxC7eL4b63xzgqSwJyQuN4tFSQIFnRHDHzkjkZsa7QdqE+SDNSy3MneG0Lg+DtkIYHo3jOTwF1bEICZ90ksViWCWUu8RFM5Y3q0LZCEHG2FHW3ZPQkzaAx5qBL/l+od8UqWZSwdeiH0TKG7YD2QhUC3CqYeWXDLoCBqG7EbC9GpHWyL2nlWC1nCnLeyTCsidoOm0BNZiE5tBdMWqDMs0EjC8bFtczYH2xKDG3L3jF4xJFTXNxUTL23oAhLrQY8DMGa/o9W1fHEX5lUKwIgJAwrlTctTkPVAgABj9DTle15xQqSm4t1YAtB3eGs9+VuDABLbGkLqCMCQrcCum93XjEZb0rYRYuvLR5zCFJmK+tPP1sm6MTUd2lQw3PPsyIMaqkIKTdNP/8dtQ1ssIV//yo8WtECoJY79TSly1fb7As0fv3NNZ5lYWXHdvxZhYDD+y4dO7ZvI886nf7IjhO5MW3sE26U8mblp7S6BPrt9d+6kAUWDyvI7frB7H0hGogXR29847eGHP4jY+kJoq6n+3E+m7X4WoZYCv3e69d+mggBTv3bvZnfHHSTcH/90C1YjcI3TPH0Fhz7inpVKrsRo/9PPMKPPd1Y7MYsgc28/dzjWTYJmoB4ZU9YUI0AUcQFKaDn9rswh5o6Cu/s9p7cwqTchNdQythrZEU2zZhe0ZQIBBtzNEW7IILAcIOQtf/G+J2tkOkobd8FqJHws65AcVG66oWgCpvxhmXu5vb1TEjixs+T+8B4kVcZ/85MJspzcPqbD2zvKlQoQY5Lc2N8YfrNn7UpcgHe2l/zZWYQW4JZvwaQV9CMCAnzwEfdyp0xUl0tdZfdHjoQyAhaYDrZscEvGJevWn0nYIlpNPbQuyaCB2NEsTB+r+jRJktQKSxarKvLs2tRCkiRJgVHDCNDwozWDvMOC0b1WU57wPq8hoaalBp52HPO5QkcqaodQ4SpKfekMKd1akmQUuiiNiXbSc9FQyJb8LyQQaNl/Jl15SJxuFVHv88EfKOK1jG0nZPa60YkD5zb3m4VvBc0EiC97zFUSQSbyDq3ehGZM7NCYy3E8ct+mJEJ444Ukp1r5kKEExLAN3pEYPbeZ8Op6FqoiDijv/y3FolNbpmB++jNg9NycFUsdM7WSfeJubEMC8G+TYIzYsVhWkAscyZGkKGzrpjRTOwGhatozN9RhbEMpjgpbA4EEll/Lgq/v4EySU+2h8273SPujuAMub2wlAMZPvTMFj8iERzcBKPTMwCggp6anRGWYojs1/Ydn5HXgucyjrAYELkvNEgRmXKGr6USPEOASjyGVhj5JHgwQHgGEDFbJaMqtBlgEIakRAJbALWNcS9lGpa6t0DawSWOpYTD54HHPSGdSLWJhxWOIhyuiZt4wHgMI7LSh0d2LwnPHAuUaGM50A7wWDnmR6KkSBwnPo0MsFMgJlEKtvPj0g3XWniXdqZzX/YryxNzlzR0JFq5xCTNBFkIV7BIb5Ly8ThFIMCDESDNbMCpxHzKArWmwGzGx7y5KD+UTp7ohQ87jbyVPrKqLVXJG4qpSSK48+u0W1i568Nmlm23gzCP3Kjeoqw/XuSDpBvfiU1c81zlwv06rJUDa8Pd7VtXt+LGZFdUg+IcSLdsAbcRa3rjbN+hqpKWbCAnf9XYE4EpLr766MQwZw5SmKZ6g2iCGPXMy6IxHeb/haMucgJNlAw8gxg7OJOEOjyx7WFEgYKRFaqeccAGLL7rhCWrbt36khldj58TQs8K/ztoIcGspkwQSHtf960KAQRccWAIDYvJRPVoHF4kx96R+4py+lBvyljiWIjtuqJSp9sBNf71vAzD86/+RqRUL624WzY5Ghi0vTEQxGYNtGeKARiPAboXMBMTi8jc70wgYjOqLujENuOzhc5cSAjiSl/+tKgD3nYqEuomF28/M0ogCk1qihIN5a5Fi7lhlwMPjJHPIC++HAdOO+v2dQcKBSl4fadbpjwsyO887shpU7v1dl0zE+PSv/wVqEMN/lwQhwoDpjpQG3jocg5H4O1JTDSUCi9zmkLwwHQkiltdHgRNoHR5FT+s7qfdKTs0QF3zSpsyqRoLTvfzsSloBrDL0k5gRUdb4ZTwDSCtf/G1XoujkxVc02hKumJuZ8rJTF3IEaDfd+UISdlhfKVUAxbC2KyFGkFZcv1KrAHnx1XMQwdw2buwvWgZnuLeyFUXfi2zFh4cINnxhbC1gGxHgvODFBKOdpHmEoQPqE8X2t1cNe2ZlhTAPY1ArT5f8qypAcvlfMe3fVKU66u69VokAjsLqhBSyaQtAAicWJhGcA/plBuDJOf9IgnYlhF9dWcwBQjZuNoEbczU0UBsJR3h7Z9TErTEY7bKHrRxKprWMXe31Y4wHdtu5AjGZAe6F15CMKuTUzZ+z87j+NdavXP2QJeYrEF1n0XPkDPFEJ3inabHOVkYCSgEwEADCAptujajQFfA8ah4CJ4bnfmg5/Rx+sil1JNznYXKg7ZboJhzS5k72Av4OwEXX8I4nfMm6GoQA98KvCIad1k8cO74BYnQpAC9I0RSAe5t2ontM06rHuAFZBQMIuzfcczymPPcKhrwwqQqiLumQD5Dbs7dbBJCmp5Uy4EZXoAZKJi04Mlu+mLhl0kBdSLO9vI/s6Oeimnkkhkt3rXtw0A9GUc5dCLl5JOk2sgXOoFuQO4adaUymGK+WbAB3LBUvXPc84NDcnwAeQ3xQ9Fy6i5qitZBEy9TacMsD76QCJECKebZl+xc+9+NL5szdQ2nvPxWG63Ya5Z0moRgRLpcg00DM3LO9ApDGumZPF8ZXPfbnC7sUwUVjHRhEdS5375n7MlQFfQoAAhvSGMDuRM8s4HFrNBWRd6fxzsdWSQu3e/+u6Ll1pZQsuCt6EdwlEF3PukIa0IwQwwLNRISB6Jjbz243Ms7La157ZdHLK1YRIhChoeDULOdscQfgVSFAYtKMSjNAva3v5Awr1D0h2x3y9K6cenBXLpmjmLL48eeWdRX7T95p12uq5eCBQWmgp2LuTpZP/P2yQSaP0QGlkeoIZRdeVQhbIvri1KxUQMgsGIJ6uDQI5O7vgsDPsZ12ulMdPpOpldsN9xZzB2Ky7kcXr6Pm4Mem2vJsMGMwevZAjLjV7omP/Qv6AdwjtZy166i2vGGM1DOY2N2akpjIVggBZRYAm8ORYBBSkbSId2c8VTYHr6babdNialvcadfMAE+6TvvT+gQHi0mCJCBaCs1qDtlgIw0gutJsbiCZKNkwe7o2LiE6sFt96x9G7Ukezr6jLkcQfVGpEHRNU4CY5xkwTYEUsUjeTWRFpxzApaAqPFn7Fl4ldm2sVEW7+tqCKtQsFDSHMjOBZ6EhOW3GRD8a6sztxv7mj5ODlEfv/MZI74H4cVegph7xwEiapTFtY0CHMoNmm6cc0lm+OuQCub1+wgrLq8hZu8wiEDWZasEjyiPVov4RA0hMGMBorwJgNIb2Mf3ggHdGc0KgX75bMu/GwxOPJzkSMWx6AJMzgcze06EEAhskvvSdRykinBTkijWRrvlsuxxcG1YbDm75yI1jvLViVYhnN8kB1dcAim7UTCq7v+x+AE4CIAFpxmDOwNgjXVNzdiYjjz6Z5ggnJ2/BLDogy9sXAwjycNOLIUkMEtaIEKBDgUQ7/CEsu7lIdbJxITWVF3fmWmYXMlUBz2BAbPMqh3l4IQfZppHHCzFqTFMLLCzS+3g5Tzb+UzjYjnjV78uYiM6gItHdwUP7uWUZECDJI+aszmwBm1zC0w1e5SzGvAZziiXrLExFqvK07TkcsVhVWOXAb8cy4HHWtzmdaO9miTMNeGRhtyBiTNTliPbfB+uisEFH1//huTU5xZGH7Y5EVUzOvzPJIKg07UbSr4fTDIM0kUskiYDA4najWnFOay6XD5kc5YDltuoFGTzRnjog/CeXfPTlruKY+VPpoCmxQ2CWNFbLQ+5IY4eNavtye0JTtcAzr6+zIVMmIMBdWfrC95TTTIPpNozAZ4UEkjDeBwSEfOXbIQqwyvDdgBwxozU3MEX00nqP9vi9SQ4gL3/kon5pViZv73cJG2wMoF6O7OiaRTNnaoSNDkBuD58VsoFyFaguiaq8XHjr5LfkQAJOixINNWyYDketdoC9l0X40Vt36yggRdiF2mLvhmgYOH3ou5Um7NteLgUHvBIGp7HSSf/1dxxadOQZzegN592Nq2Xcq6zGvBwCjOYoF9Ueo0CBGpm/eQAJ1VU1Q4i+gXIGorwHCLOnnUB+zyc2FSTzCrObUK28cTYUG1yPTiYEzvIsMwHR85xEDZ2fWX+LBGSOmZwYbI3I3R1sj7hjA2lZldyGCs7DKNLWliiv6qk8V+GpOST0yDiCuW2ajjNQT7Eni14y9cs+Ixo1Jw7LjdqKg8bQzujaR0nCZzb1iRVH0ZGl6dIvc+DVKYKKVhhCJQyhoURJcEiKBjBFAFKqKpcEqMqHAfH0IopkuamWgycWzxtKoHY5ywLIu1SrZsFQpcPF50KXVQlIIwMWCpxIqyuVj/mE1xchSaloKj01ptftLFS0W3V1P5Sw0zfmD6S2r7zyEsJulzUivLI+RebkjkOwm+7Lvc6N0QCc25H2Z12cyuMur6Jct2Bn1EMhFl26xAt1ldxrWGp03P3Lewh0W580UvMFpaG1mCXToUzpxFcKOaiVLZCQU1J4wxs+zql7SD0v4z0h54F1hQh5wOA6wGDa/jPGNyq2LXnqeUhKfSakQZ7n0zUqfP1LYyW0i8tJO3LuARge7HZvxQ1n/RcfKtN2p2B9WR75zZhT0K7WeD0+kDubL/zlVUvGptRue+3xK25GRm3n1gs7Azg5vYtJ3vB5UmLy6PXkYYCKUy3ACAsLDCAjDLcYdN5hUw7FBtyA4GV6bHiM/Z2Vj9LDFpSfZdBxnmL0UBCN9f/4yvjJI/oV2bRi6RuvriZ4pAf/pKfGPPPjDPpgctUwS8uoIcDZYnXMakAwMgdLlFcAWTdOIAQC4+yAqbvKYBBgRIwAQR2nObx7EqgWDpB4To+Dutsx19SysnJwZ8vlMcCNd68Q5LmzNZMlI1s1Z8+cM+65G0SQcI9sYc6Wets6y1bogdAW/T+jsfuJJDVE3fEN6P8zAr+8MwmqkXy19IP6HiTJ/z8ofWzjjgRAqv/u5l/0k2qY5h6s0J29M5KQemLdmHomCTDVkm2BpO4M09aTwLTVBEhbQZJ6i8C+G/0bJABG8ctFRLWK/PoyCtbNezGwNRXYUoVaAbBu3kkJxDspxDtreq8V7FyvLOxnojqkqeh21NK22XQbRoR3ojiodVhD60hCRRDRslMBILDLREsACzUaBw1N0LRhKLHAqN1DAmBVRt3YJiAE0W9euvNELATAggRROjByqJjbagkoBJAsCAgGpP2Bhr5KhARCMkGh/9DWfiYkQAgMkwkLercVmby6stmPJ1VV99KYrz5Xriz93mQJjPnPTcOWivzKoxfduP+nfkoBoWDvuwZC88fEld/GDAMDGi669uLr5nHpSSSQ6Iy7ITD2lACIo+565MkvECCwx7N9Lvs2BRBGtYEESP3Ove2+H9oTn0ACMKqFBGbqe81HrOGKMwBRWxA49omr7vpFATCOPxjRvXh3Kwkw+H/eUcpenwkhWE+YfO76clflyp0RiFFfGIx6ZchZ6qV/HTOlpXVC8YUPfYjgxR/ygXuGwhGv75Rc8rVpOwAzZoPo//SxU3/24uCR/bAF41s47cqpCxK++fLODaQcuObUqad/EmbOC+z9WMMF30D7zgUm7980ULz/R4Fg4puPjN79UHvwxBlTINl9T2hJx+4FMGcCCnzqBc5YPmjowf0oNBAGWot2aDZ+ePsOMyb270+fAY2P/2dYsR82SKP6TB3FhAV1qKoMpZcC+p+xyEuVStlXf2cIW7zz6uyDvDvP/3lTM5/72bSnz33wCk1/9Ka7HhlCOHv1BaP+ufjKlz/E9269+UcSA+6fzV5LR192Qv3tD1yxePePvX7us+f2vXX5PyeQ6qafAtiv7rn7yuK+zysJ6b+aB97OcS9e+cS/9dX7Lv1daiLh9FcOBe6664JXT+AHF9//L/vSsxc/e1Pf+r/+77pPEwI3/PThw2Y/dt1ju+x6OWNubPzl/RdMhe9c2NCXr/+SM/8w541nztztEgbf3frzJ+875OSnH7iyP+Jdaq1zv/+8e2dWqVRKuS/9zQETk54o5dxbCVZLqBvpoY+PKiFFLPHs6ieN/3vz8itav/mPae17DHht+j//oq8uaYEp9zfrsr/pTxfNWDZ38jP7Q9PCy39302d47KQvPKhRSw88YWEY9+LAAx5oxuj7+GFpsSEcvLiVu7+80xIPbR+b/qEhl+314On89ZrhLx429flTVEAUvrxw0ZE89Av97B5aphyyeuR3lzQNXXr88Y+POXTljqTs5P+1m8/gZ9fs84gmP9t4yXVSwpfeuuq+nb/+d75ynS75qhbcrpEvDfvzU00jXzl17BPfIpUaPul1rCMTb7n3U0/LC4i6z69z39Reqdm12b10dgMC1cC052EEatvYHvCic2YocQChiYj/nD18rL751/ELm7l535sOY89HBsL0m4tc+lk+d+4hr33n+3/aDVqe/NS1F8MNH/7dr+HOg06+mv73jdr/wQZkyS0/AfjSNfDVc2e9FLw8iI+klx742E6c8J85r/zk93/Zn9r2lZWjbz2JU29Pf/Sbby4f//0/w79+8dNnvn3OFTth6IGPc/845j582B2MeqrvJSeRJPzgorFT0u/+ns//j8u/wIIb6Lew9bzvMvuV3/7kv2eC6PdD738v00QJHb8QsagGTP3ywuilqpL7K9+fNcCoDjXARPdq6m5eL2oK2sm58MsEfvTv4c8O0YOz/3xd88+ea4ZJj48PN36Dr1w+fPHeY8YZ9F84s/jicdx+2rEb53+sba9P3s+QZ8buu3RSooQj1xzf97hT9940b9iSE2auSRpaHk2uz0luvWK3e/419I1jxk5n9AyMD57RdMLGyfd+lq/eOnnjmFkbpp71xoSpKz940hvTps6SoHDXadxyTt8r/rPjmh3O2NR0zZmEhJ//C+N7tzZdcyvX/KFhtxdHHtMx4Pxf0vzkNybMa2r9gGB1tEuDJOqWXKa68WP3eKlcKfniz/WnpqgnqMbWl9NDufPjU63Imd8fcnk//rbjyLvv/se5/VD6z8cmn306H/k5p9/0v+8VoO8Fu/Dhi+p/9hF+8PhXHzvsqH/S/4LxzTc8O5tgnPjoo09+kq88/vTf2PlWX9J2179+UbyTYVef/6er+cQ91/5Rn/w9CQffcd/CU7j4oxx7fvKPK35595gvvfDvp/8vLZ5z47VnYSL88Uhm3fLA1ePSC5+97PrmPxyBBT71Qysy8eaL//0Tjn7mbPu/R/95Vd/vng7z7rn14ubDri4igwAMkllYIUDhXO8q5S+NBDMBxtmfw7Q1FKJHT51IXQFIClYv0gSGkRhCIwtJioD+E0CQmmgowMDpjHhpL1KUBoqTilQXp9RhDBwHob70defXg+qXMqM/f7sA+oxHSQEEYxugLiVphHFp4Ow/F0YADBtGzWDAaIARKNQnAEkKYP0RNPeHESATom48pH0Qoi3AHFAFhr2Wd/iJFER10JiV/j2kLbLAu1XCBCCqJQIIQGBgjL7mf49+14JAIGoGoUCAAJA7YS0Jp91y7e2TSMFAgBkYtQ1Sfet3ECCA1ZCQCMKQ0a0AiSAMMGRIYMJ4txf0q5g/0WKiFp/J2/xsUm1BCgNP/QpiIQmQEAhk1DIkEJjRDULQsuNoUDdBVSgIMAPkyHMjJ4zcoQDIhKqQCSQkZBJ9+8oAzKgFyACZhFSlKiQEJmRSDWRCencFZt3w5zMBwYCGx7yU8hrRe2I5o8/86o9WjyVsnfek8e4NLpTiT2+8DwUEGEd4OU9s8/P01CILTpzsjaUTSHoJiXerxIF1rkgQ+PxfiwJaLZhSZ7rRu0QsvPoi3h0jDplEZ8j8PxYsJBoydZfXsBDs3dBLKySJaplVebDepVq89IMJgo/NOi7j0M5yOeCRe99OajmtU1QKSaEcl4/nHZRXVet9SqJ7Ob2wwvgWRO1Y/0XuP9R13lkReLrpwjxUiboWPIDlJT9JrTsf1k8aGNMQJYmw+RU5MG7yjH7Y+5JJM+ceMByBfPSoSsDzXWeqN0nP288SkKDwmZmtqFvgHZ0VgCw5/5Eqpz3gArCueD0nr+38BlMn5CefnQuE5x99KBD47OqVDw4hvA8p8NtVbU8OQxhjrh+eBzxb/02st9CaIe3fpi4ARDz6+upn8tFX3TsdiMU1v0JEe30F3YZy1jFpwkpf8iqVluh734xKCuThgf0zScUb3a+uM73vKNX3o6/bBUNJuPLIcupUio8NVq8ByXn+0hxqTnyZT/JvjaP5q4s9iYDbTz241j8CDpKhSof/kb+7fzlTi5AfdVluAvK6X30tSAx8rOx/S4O93wS+6qX18wiQ8KVflwzc/SASekcx/st35F1x5V/mmnvIxz7QP3b5K3/bjSFnlxN3YvFOPM0/cHIlyRA4WWjgI/f8+kP1y0fJahGSq7zDJLlV7sHcGDY8sqxi8f3FWFH25nFIiIUdcsm87gijtxRzr6t4Z8mfPCbJkV1wDLGzrewd/xzJjc8hPH1rXPTwxUImxyEvFMovXP8YL2hf/xk9YPZbWQLghTcWkWOMb8njMvT+QnsZG4ogsnxt6siMPZsy6y0Q7PZMue00ANHy3clDhrl7x2Z/8wyeXQJ4ZRbZ7AMqCUCWphtvvPJ5Bh80+7k8WztGVouE73kmQLBkRXCc/oXQsYlc7xuKmAcaycG1ZpUijmUTZiN6T6XM8T+TBmrXjzjkF/e3e6nk+w7dtImYFXYgHF1fMYje0PWXq+HDR42sEDvb/U+EbmQN9+MAHnmqTHUDTn/eP51+RMAEbF4OwhUbdqKXDenth1sKFoeeU1i55KkGFUZ899WYMXVgHqjUj6f+IIKTp+l9X2Pg1z/aAWBF9/a9SWphzJqaqyqP/hrBZdRZVlf/fiHRUufUIYekshwcF8yWrHdR4cixGArFvx0HsP6Os6bAZxYHipvDCPqOYOyk3MgbNvzkoaE/OgJgzeo31677yXfOXhBCNyTM6VsxiJ6nm98gh5xmkdSB3gcU1ZyISCYc1iMHN2YPzel1UwNC3PGnqNBn4Gb37I4zi80XrWRzR+tEWsKk+gpZ8fkvc+bH4a3nFz76dhtbriTsE1wekULbW9SMGC3k1vt5U6uir8OAnE0Y4J4PHuvqfRA1E8eSulHzv3btRl/2pY3n3cVba2aPbUgnECt1t/6w8RoqN1/3RAIMnTlgwGc+e8YJH5C6wfLmaZg7uIf2dgTGW52BcQORejWJYVNQaQ1yZKS5IyBrmYjofQVYsmB4U9HLa19fubGtwv4fmf/00XzKz+Halwt/8bf9cuZd1X7eudBnyl6zJ49pNhNEDr7VOuBjJuU4gLl9jIOzqmzsMAbUi5kzahRpx3ocXGRFNiiZhnojIOXUv1O7a9VLTz/1+Mt2yu1/G3V0x5xZLzVcHv1SPn/o5d+ieMiBs6cH8NzdUay79dConjG9mNcAqgF3Nmy0bNhUKuq1AsnsQbktXQ2OcgpIAEG/NKd3Nhu5eHxHgrubhRRWPn1Fqo+dv+sZV/T/Q+vlflvxB0/uyeSf79lJ7MowmZCEOPq6qQeMTXNrkQEDWLU6eP9d+4H1Sokxdm698+wrCBTpQ+5Z8mKjt074rm9Mg0KgOmLE185ubTx6zCkHTWi+Yd24E3/EoN/vDo7RwyyrNNx2RFFPzniiGqbYhMB489nMw17TUdL7KCU96TXUsXAtgGgcRnQzf+DBqF7KGLXcAdraNrTlSuuaGvo2urf9eJTSmQVuP6PvrPTznwU2vPXW2yvbKjEWBg/tN3hgI1QOZeqh2NAMniGa+xIhsu6xTYlP2q8fiXqZADte5ll4/cVoEaD/CGQAQQ1Er3WuL31l8ZJX32xbv6mqb2Pz0J/duMZXfkU0NJwmDn7GN9z2zNPriHSr5iEDR82atdeDD4V6iGL/ntE8HDfcWPiC5fWPHAqJ9R4KovCNlZ6V73sGi8gZMxwJQoaK6aXFwC8tGPH2ZmoKp2bDyKMu33zvjsDg8zc+cNLCRqrNEOAxAjQOnftSRsALQT9rHqdcxMDzd7Zb3PSXoZCqlwgBzbs3Rl9y+DKAkLPDKByINEXvLQAzHMcRAgWAcb+88ZOTTn7w4j0BgtzJcQAhIc/ZYrFaEQ0nFqf0x8Bpu2Wh5/GlMwZBUC9gCezyn87o688ZgkUQzVObXIAIakH8Zx4hsbcUDEb8dOEt88CCxJKS9sGQ4VVgzrRx5EYeWPilNzz3R89shGDvLQVgr39u8ujX7A0hEipMmUPFQMK4dZ/kXLYUphdJA+/qzs3ggFmITNzbYpADY//Y4R4fO70PhETvFZmAXf+zxj178RNFUmFCe04lEzjRub0R57YJAu9uUXqbgDBADNh7DNHwBD5wc7t7ZfE3JwJJeC+YxYr3O+jqdve45FstKIEkY9q8/tFEVVJevhXnuYl3u1NaSpLXIHSx0z7KXViAo67ucvc3/++gRlAwvatknkWmH/xA2d0f+vwQCMIS+h6wC+UA4Lk2vAY+196LbpVXuhJU5R599LF7ERPDDNv3/M3uvvnBH+8KEJKgd4Nk5DEy4sAFTbh33HrsAAgQAnzo2MERAURY9hrGhdvFKysxB48uldjzqFZIRCJszt/ecHd/+75vzGoClCTB9A7IpJhD3dA9jh5VBlZduX8RUsMSmHJ+mbIByBNeXYr84gXipeex6NHBE680Hv3lYRCkIBj91TvecnfvuOfsw6cUAWQBsAEDmklgEmD4pLlzRwJsfPyWaUBiWIBZf9jgZQnAPel4ci2RbXKHVa9TyCPIjFCJ/twXm8CCLEBx16/d3enVr9362zPnj+AdfMHwSdNnTJpUB3Q9d/2jBsFQEEz41Wovd1QkQZ7y8lOYs61u0sde8c4OgUeX8iHe8DO//DRBuULm9Bm3396zBjcCse3tFa8vW75y3fpNm8vRQWDFhgFDBoweP25oewdA5e3nb7u/AEpitFBBO5x2zDDvCkae56UOr/z5cczZdldg+IXuVQ5O1SWu/tzPLUTmbsqAIXPnzJ7cWkfNGEud7R1dWU5iVmyo61OPUZ2vWvX0088DJJ7nRk7jbsd/pIkuM7A8L2f+3NGAs00f4NiXsMypltJr3b72fzd3QcCFR2DK2HE7TBgzuB9bNW5e9+qrL73e2QkQ8MwUYfxhR+4T8syEBJWyd/x6KElkW98CI6/tKBABCci6DuXnrr10saPEI7I8Ao0tTcOHjhjYNKBfsVCsC7FSKW168611y1a82baB6gT3KI9O//lH7TuCUkwkgfLoft9cCGwHKmHZFXdRH91oZwwpbfffcNerJQhyl/Cc2pJICxazPPNI7WCO5yh3LwyfedjsUUYXQWDgWZFXPlMkGNuHFnjoqoU0KuQZeCQ1Ntz34MKFqwBJ4Kpyd7oXViuPOA7NU/ea0wqU3AzAiHkS1p43DIztxujGTRcuhW2GZoBHUqP06pNPPvvcKmqaBDjqBnA8UnPotJ13HN4BlNyMmg6J2v513vMkbFd6YNVF53/Gqzn11AJiJKTQtW7JoiUvv7S+1JmzNUND/aDRE6dN7tMF5J1YgyKAPFORdVf87kVSY3vTAoz41mPupa6yagEekSUAbctXr7j61PV7x/fu7xLFVI4e6tMypN/AMSMGNwBkOcgAJDzmVmDRz2eAAtujSqD/8be5x4rLatX06FgI1D4ZWFM7ZlGS6F7uSuCeC0ZCMLZXLYXG+f95cwh0YSa8BgiP7o6EihDYOPEIkglEVQRibkVYc9u/HtlMGtietQQYfeSCnYcRKybkNXpoMF0BonsD8DyqCKufu/Z/yyAxtndlBsyYt2CP/hDziKGeHFAQ5cFg1YO3P/okGO5sD5uRUTdq1/32Hp2AZ7mreuu5u2OWAJVFd9/71LKMoBjZbpZZ5tBn5z1n7zC4fwDyPCILoY7BcUfBApCve/OFp+5+ugRKYnS2ryV5BPpOGD9h2uihQ5rooQ0Sg52r33j5pdcXv9QOmNyd7XKFXAGa+/VrHTt0yOCWvs11hUQheJZVypvu3rl99fLlZ67fuvosQFHa/Jc+JMWcmmkIoVhILSQxq5TL5VprpTnJTvPfgkICPLLlkgAb89+RqiGvYf4/Z1ZQOCC+IAAA0GkAnQEqLAHIAD5RIo5FI6IhFKsFzDgFBLYTrI8gLOsQ59P2XxgOuO9ADNAMkD0C6joHN+Dv5ANJV/ED1jjT0z/bvyA7rTJvefyu/MD5aKz/ev7X/hf83/cPeH2ddReZhz//1f8b+Z3zJ/yX/O9hX6V/5f5//QJ+mf+4/un+a9rn9cPdL/e/+l6h/6F/jP2p927/o+qX+y/7r2AP6z/j//r7S3/I///uP/3H/pf/X3Bf6F/uvV3/5H7Sf8z5Hv6x/v/3K+Aj+gf4b/9fu38AH/H///sAfv/7l/8A/e7ue/8j3GZBe5vZn27/M6iPKVZNH3L/pewBw3NQn70ezd+9nsY/qh/+D10Kj0eL7EwdG3gYhayxGhFc0LdMb5pL9dJ49Co7+9nBiNR28g+713b2SHlDylV2ushf2eiuF/NULxbhx9dIyf8Y9T8i0MUV8iKc0LMf23H7/4nwvPUzWpDhTgWnObrLEP8QZQqzIYnDGAwk5bPca6ljFqaPDBIBWK5ik6PB2z+HAqkw9F/UclohcdxYstcT3lojDX4QZLD3S3Vw11dBiF2SpyW9pdbKSnuGmJcpDhxYtxtp7AVHF7JUM4u/FSb+QvAn/kWlGtASMZlzp3j41Wo+Uebn5UZsmE4+quOzNoT6oVYwco9ER73qPB22qYKLzSbec0N32aNGyaxEbBVyuBMT64okHPsmu0MtkcKLX51qQApmROo+oWaFrCat43nkiY7jx9HZvjGnQEA335xiuLbDjoSm9oe2jaNlzJgPwz0ZQzw1IVi5WVdjhrDZW0c4T91Pfl8EjBh3z5JxSm3Sd8WElgY8AqfCdpz/os98LfWhUdD/uEnMUfb/xVMxOHJPu9SCc3SHc+9BtATgSX/dvSvazvTT2v/OaA2Aq/W+IvLDq7ETuAvnUcbcghS+0NzP/JYclXUYtHW9o1XzlbLziNM/Sa7WDliPtKufIbHLB+Fz7OJuaL+HIjoyN1ImckO+iy3S74MAVcE0xQZf2tJ/y82f1V4WhMu5tYXVQLk4WPdVm3xtNckTRs2p7rO3nDDcgfxgZJ/NTF5x2tpsEJ/dccs6UhL4Pa3olFxFcMMFDNuUvHBUCLTCGIRHGlu+fDX49Co/IQhIf3vc3IGBG0v9CngAAP7kJYBythqZl9XfFCCuHtnteSDl7JrCS9kJimP+hDFBAlPO3P/H17hqbaC+Wk5/OGgaOXZl9c087eDVJeJOJHUjmAY18eGmRq8dZlBWNkpRg4oslRkuH1/z2eeLU2GB8AIOgn6yDYS0YgH6uOJzG9wnITcu5/8uZlGp6LRObqq85uk3HJYCl5u2t2Km0/UkCqkh85F1CiG9w+NxIOht/qYsYcXXC/LISxdQ01HtDDxla/ibXH6B40BBJhK7dbhSjQ/IZRvnAA9J8xmd1cvIkqP759fF3k4MioS1pSknPEYbt4J1gTfMoBXRhWR5ZSCUpwPKULMManT9d5pqOO/wDlimJhnvCxxDBK9aT3DDs8f6ufkRlXgalqvx8T1h5lrOkcAASUWyes0G22hTEMo8nKqA93oQvQ2UTKGIDYCaF9KgtM4cgQDVkNYpKR+asSn8ET1F8lQYX90qnTzCidHY1ia1bbFP6r63b20QPd6fbpiUKw/R9vHRKNBnL/EzuUjtfWU2qO5RoJ8XOp5axAcNVVCzFoRs1beb7nHmDhV77jqEBzrnav9A8pLdOTfe0GdE5d04MDbI3JFYuV8rRnI/u+TuChhCkYImX5MuYTGnvyjEi0/5uA16pAEc7g7zo/XRbvGLdYCFTP8LCphaHZ0q0qJMuCew/kN9Wbtno/r4TY/48gbztH0uprlg/Gu2jG+B21pNwQClITaaTuO06jwrlAEqg9900YhFnJbN1ZJG1DnOkku8om16uNEeGtjcbigj/TyGcjs67XSq1TBlcKoRCzqhoRLAE1UW3eENDRcd9g4F7tAigvb5SsC60X6OQp4vDznvZlu9kotgv4seq+Kfdfkrd5SesKEDP3F442IeqE3/K7oAf7BdGwU3G/Ub/4DK0yi2lLNC4nNPqUhIkSQO/IEIfWL5CGu6feYH1+HdgN1NVD5JFZCsFJUC/otmQuX4LHVYxq6fu7uT6lTiFj9jgwmQ1EojRIw6OxfVNi0Xo7YNLI3QaJ4T9p5kU8tmp8rgWqD2t615oJwIYJtwmIeEXScv+3a+oZ0ywQ36zp/Qa45NPwAj1eDilI5GCi/bVNgtID7nhrrB3IW3vBRQHuPE8PsIdkWn/ifcDfKhss1Z8ea1f1okg3UvypEXGd/tRKjp+lZkeSoGLiQrrXjGWmFkFLm9JG99HgSnagCJ2siaNygACIxw1TtEGdn1Qs7SK+LnIGfdC/JFXX76qIBJ95AEWNRy4WpNbaDRWehCt4syGCDmxoee6554+MWqXXNM5jQgcjjr/cQm0SfZWaMvUb5wLfTYQr3anH2Wxis+7ZUryiykno1Bv4WmaH98YwvSRx3jBctMFv7gca8INFMQ7fBKBLYmWLHyCtiEkrV4OI9j/vTnUByYyhEpGKc+C57R++2BzrOh/oKjI1nJcRRPHdq5/4NPwTZfIyF8yf/sG1MivBmDn4TDt4d9ZtfbVMhm5RQSkCX2ia2wbEdl2PRSox12R/ebvJgUdAAACUbNU5QqM/zpVx2E0dIAzb1k5t7UtaCLO2Rd+GO7/K0atuuUuBlzXc8UG1oY44xMaqxHrlA8eVRlDdwLah+erIOw5Ms1h/AZTArQSr/9SasE8W/LDigDLu4XnCN1dP7zALMmgzF1GalRYsQionyHa5fOE4De73PeU5NB5eeQpKoj4LKvEZtx9xeloELNcT/ngGIrR44CBNLQs94M8v8gZU4kKilqiKrC8RQfU6wWC4tI+cXFiPQy2W9ZzUWjJ1rD7OSCkfKSlJLHniqn2xlK/igJkgh1tVPv4AAz+Gq30usxxTneGfb1wGTe6EVGdSsH/Oh6TQTBbf0eZjNTCXFNDtTdb/ERD2/rppjuvWCk6Rrl/O/y+wQ5UllXd0cFGqYuy+l3uJbV2RlaUU+7OR2Q9ZKI96i7Gst9kxbRNhhZXDzg4W5iA6WNBTFLI6669p43erSrIuYzLQMq3BuMJaEAdd5UB2Z1uwWyPXvJGN23N4WSoOLPekqpNcQUqRqpR9VyRBFXlgQBbmFtd12mSavjCOF05Ci5XhpvKhonX6zCryMEAAATas9af3/Iz6dmuD0aeNbNSf4WZUnF3p5lj9ZK5EGpC2L8aygAx782d/wfxXQ6lIO4Q1q025LxktBwBZaSgsCPWOSIQaOyAYs0wkGXPF5ER0lO4BG6muRB4I+3wLnG9SvuW5MMkM0LvDD62SXAevEBc/hXd1+JEmWl8EhCaHT9C/nO4EqqWwL5q6+yoCOZdoCtFPkyoNMdr2H25ksjmx0k3mmX7BvqQOkKN31/gSIInHTjDrlx/PNX9r+xJcIkyyJbjAMBm8nyRKor43f5pdwGCBjPYuwKFnZhxFP4mRDLlawk7NVF6bJHLpw4TB2/attnFWKs1Am7X5+9xuHqrbQh3kfu5goLbEkzYeWcI/gW6bhQoA5tgDExDD8lal/Z3YBODwBmKEm2cBS6922XfALuwAB4/6a8aZPzURO718G41sctXp/J2YDe6h8577P/z7nzuxBSc7nYLneKxczUHtUWsYJqb6QcwwAv+nKbbTMpfRqAmMbyl/j/vB7Yjwkp84+OTXwzJW8n1gEWPuX2LcGZs8QXotApy23TJjH4epVNDHp6/pjlQaPMwPAT6XNf8rQMlz4NRbIS102N+9KinxWAUZIyc/DXOJB/V7vYQ1KR9iU3Cqe9msWWJ2kViVOZAiQKVJ+79xvaFiJxyX9AkC0lDAs4XdsACjJQH0GWm8nWgerBbND3CXNOqZvTmgVpfKWHPtI8AvH7G9NaXevDsI3g2EjsU3RYWY0sIJKJzBaUmv0Sjt3EGW5Thz0WuH3xvPkPoxp4X+gIC6wzH/aSj+rDE+8BfuLvFHv/V3Z17zMLyeaAcqDlAwPNQLtZ18fSw/38Ls0qQ2q/KWr9EsdLZa96rn/rXmeyhtzYizvR39pyeEA1Qn/ykyG15tCvKSVMhwrvQUOJ9aIIt8BwzJCufbQD03VRRU1YbZBX4wId9sagQFtodkKGC2lDCIQ6dyhO58kH5eYamFy6PXHgxX2OvBqwHqgfaAuW/rTQRJ00AlP+mMlxdxnCS+iKkZQESpCybbXu7bgxYdRRSctEG2ZmvEYTrzUc4FXU1+BXTlreQISJRaxATlRkcEs4u2kJlEIVcyY+b8A5OHz5gYBekUGPNQMT6FSpzLyykyttk1JkSOO3N+Q5XGNcRtuDBOYaoR5BnnPr1xwfVPszN0fSvhbMAS3HNEYoyxz3ybQYk0cQPMH+2Fd6Dfz/1JcqEB29BPhduzm3yEQ43IyfJsAj/c7LgT8lQ3DVgJflLUFm5+UGze9gCKuqzKOamAwdCphyqFBOFwLDhdoVRXmb2D2/qr4aeSdRCue483JZxby6IvKxHItNDAXttmTBZYrImbpARiPE9v8xsb01Mqm47KQKah9UX8rW1991KIJNCWAEUZcwsvK+zs+nqdHrIRJsqQ8p/NEzIW12dsHxhjZht9a2mcXVIXbvjY+yDVRaBgaMPf2/r5kojjBwFvMN6RTVfviOhYDx9ExsebsdfsQvH6dMaxxIQrU/gR0TK3+hEgjl2Lhaqb2GCtsuZ275+OxiSvbid3hrKW/hokpzR6ojNednK5BQbSobUA2f42NHJ/zRX4IlfZHv87yLR1shKDrrv6MBHL0ZCWIkjfRdLmEmrlk/AYn1W3u7yHtrg2jnYwKXV6LhF9R4eICMuUdHx5uaKFdXPrHqhiKSdEd0FCbB1gIEQEtsEqdO7n4XtwAA+BFSIZ1AAZnSoDKn7LCK8tYE++0am1PFvurECjny3bBslzxPp32vbH4pbyqcPc35V3qughU9bjiOPvwvmDS/c4rAoXfXiaVeG6XEGqxTKmGwc/K6gzCxnkTi7YvVBLboCr9RaZCmreXrlNfiHFcYG5rRcfm2VTk+QlRIsvRehLw2qTsNvDg3XWd45+6squz9qIzjZDdSYHWQ12N9oH12UpFmFiaMolXTONIRiV5IkCm0hHnYVZqVIzDPspj96opFY/IXptWAh/rfkqrzx6pgTyI+Yay+OrMDyZpwigyYPFcss5G1vQA1EfVTuIb23PqCXceVnEHEHj1YtuX8KtgM5tsnVZR03ZhBhzweeNgL7EoUmXstw0B6NgDBEBwfj69Cw6AJtpZhn3ZQSjJJGTFUrlt8cXqir2C4yDW1WsZsilELlPHsj1KGzMvkf7kEgCqqPJa5oX0IVFnZLVK+lIeT2JH1ti0T27GyQFwB0Aw33nDSLyQH+kEgOClY52PfEaH+nut5sJtDOJbXQFVFqFgfEhP8H2iua8yB/cxgqHJcPLp8EAs5mpadT9W5ps8kUTHyrL7IQuuZ62HKXhn32tYHup1Uie23WRY2gKzpllvqPDfXi2+ntKxN4hkDutTdl6Oj+JOwC1Dtkrk22gAdcDA7Nu8o5PWF+QKUuPRF2mZURqUcoDr3brV+Sbu54Muy87eohlMKMsE8eOhTgnMrGNmtsSwipVDNwLtNpeq0Lvs8JztwAilgVOTf5/VAzgYhkUw12LJT3AaO0SzizNhegIZ0Bp29c3KkRMiIC6fCs3oKjtWXCok/BCUvxHAz+kJP2bgMIampddeFXleyQa/hF+4HmOkltw8UD9xpbp2ZDxdApdqyn8eMk6evsM4ygnpy8KHwWtBwwP7yHwZZFkBWnfQrgNmCYBJSJLN4uwoZJGqRKsVjzkzhyxAq6q5DhC5LcHGixKk/wRkyqy3jg2OQCCgeBpohzaI8rU/JkiziuFfCeZ8EC5+gvKRXhEMrGUnHFDX+QaIx+tVFjALAOPAxPhq5qNO9Ej8qV4cOs6fBrFYnTZIZMLtIRLeC+YFDx18Z6gTJho7CXjzE58QwQXQcoLvd944s1uinQycbjkYie9Hpd4Q9UZPf/AIpTvkq6BmDBLmxx978JDfWIbxBNGyFyo2biSP9BFSEhn/iMh8O50mehl829Yijcl/svDJusiudL9jE0j4TOlhO8AZqQS+YyhayxxrqJegGjRJFlhkb2TTxVhpjD4iBShthsnDBK0w4MBI6MMFig0IYgiDoTJDJyDGIGgwih0VZnd2TxCpL71gQxNcLW0mo2MPgCppsHzw9mHL4cUW+lG2qf2kfXrfTCJAQ5j7u+Xeq41qJIlW/5DlMZRdO9oNlZGFY7/ix008cXEasEukYy52Ly9/T3vRRstOPYeQSgLfECNIhEBbTuWMjUBgNvyPo2KV0x+0YwHachjNRcVZ1ghk7B0oX/A/z5JZ438nNLXcl3vS/WVjaWo/kpg46vp4jNiKfUTGnayZwRJT8ZX2/pGtv6NDYD8nP+0ugBUxgN2JpL0GmWaMQci9EbhVg9B5tgWNyCJztdnIm/eAJgmaeo2/frwMvsg2ZalTaN9PMHG8mXeOT1LGOI2SH0NCDiD90sxXLncgcOjrQc1UdeTrd4ZN3O5IQzDnvUgzTjXlsgxp3RKj+XjbyRVr2rbPUHXfduWuitu1TU2OdkhArgR3l1P37XYmm0/jGH16Kbhvcp+HKTCYtwuhn6l8FBXPGm3/ldwMHQAI0cVFdMOu001vPQKJP9fzg2/DUDqeHdAxm4ZBSy+N+0gW4AxqLGyyksTL3UX/P2f2sbEiTzprUp1COjkAI9vvXA6v3gi67JDqP+dKYWVocQuYkHwH9zNrynAf2T4I4VE/Ba3VAD239B5XeY4S7X1u+8ZB72ORW/TFVT28IseNjbh3d1M0kJVWfIbW6DIDDHSYiKEy+Jn4SF/4TXZDcOMazYXFoyVwoIHG6eBJbGM/tv95hWCZyBaFYaIZbII/JisceI82Z/ZlgAC535fBY4FrRBTMF9sMo0rwggmddqqeMLRvycwLeVjViJZo4rD/HxTHoQBIaRbnhd30y1RSkkDghyRKgEKLY3TnDngd3Nm0nlyzqXWTFrFe0VJmPjOOh0tl0w1lh0PefpJBw4jNsuKhRh7IXoE2rKyZiomX+wZvLPEdq32lSzWWWVvOgE/LEzJCOGQQJ+9Rahb7Ohomdr34oDdm6IHh1MJXqJcduFnQnelAgA84eu/wmTj6JLgOG+TdjDIlY1XJKzJ7f/nnmRT4uWjUwNTgTEGpseZptg39sHQP5r0Nzc7DmqpiDqbhdQI9P8/Q8SaO32FdUZcyM87OJ8iUePhX0lFJ6mbQghO7GubabDbH0hAMSYKUDxuuG7RBiN6rPMOaLM7y8ZrDRKHlizjmdrcOLeujEe7cTxNbjgVwKoXm4uLFPyX8gKO1/Un0+Ixqr5r6lYSA9DH7i9MNyJTc2/nW1lmdpmolFTHjvZ4s9Y6bVMJN5YJ+49SXyZlXlW2X8fFQvXF4MK8q07jaR90SarBeJQDK2b7xXuWzspm5KrwB158Xk/WVt60DbMzN52SwNeO32D1dazlOan2lmMJLXk54lIOaG8JpoJ2TeFzCQhrpD9ccgzLvu4MaHvJzG02ecRb8Y0EhroHZkVi2o2pgAGvNUnt/udD8Fl+Y7Kaa08ytpAHHjOk2UAQShu20RBLVk3HEWYGieS3wJt9kVecDMknkhWMftOLcy16KT3hSnbbUBfC9uh94L68qcY5/ywklNeJZinU8EG/uLDome5UGSQ0IQo/KaervfjVD7It4LyzYlNk0w/mu+UkpXJ1tmq83hafjPn4dNDosftrF2361eErZCJWoFPT6w25qeFd8PxrJPqcxwa6xL2arR88q08wjRhSWh+AmRcQly8vDQqQTzMRd4tzz3jvn7Zl1Ck7oFt+HW0uM/FFAdJnfNantDt1oJqmigUR2fgC2bBKiditNHir1pd6kwZ7bcjIzZfFi1ofc43salULOeiGTK966ajFULwu8JVeWQl2SmdNFLF6CsHzEj6dCUYeP2sJQYHj6eaA7Vn3ECRbS7b/X6YyOxPf0NSIWnnHwmsiG6Fqj4Jy0qJhWFxm1ykafgUMM47vVnWfmlxkH+q/bImgh3cqnGnw2pY/ZdsA2S7hEOIAUiA2v9cyeFJ+rhVRiKXLqSS57eXKMpzn3CB5qrzimw3KNd3B6Z6uuGCmtVEk3Bnw0Zq47hJv6v6RzCiR7+oG7fvo0sfZwx7fMdBRVjUNI08aK/cxStG7Nn0kR8X/Zq9XWKN5VeXOsaMEFWsSKW1DT8u3wOD2c1AupOF95N4JKASOnjyWNSsglU66M3Q9LdcqJcnXmbfiBf94dG0xlnCcO6h4RWKSnpNAbfsxjzTZDfvTuk7upRHex23/5dONV/Ft7nXek1n4LQ+qPSawx6UAQF5oFuyolU8Q7673tJYZqZx0OkEXVSs2uo0A4B6DBidjtYXg/tvMcT4FVZ7JejZl/UFRjZl6DDs1QuABiu3ey0u8PW0+O7ssZhwOQ/0N0R0aGHrRn76Lhnd9zKhqdxX8wA0v+x7jdf5AU6jkYhpxW/zHV3pZbCBKmMjXUCQEjEe3uAbmp76aXwcHt/kTooYhn4uIks28lAUPtwjZ1ZjP6MxjfiUH4+Cq+70Q3xt+2C/Xf6za7+Mlsf51BOt/i+UA5peAJtyt7REhExgP+X+lnZbgTJ4selzAHMKkjWyT4A6wo77XUJhWEKgdioz/0Hm4XGH8op6q1a5myaI4VvPzLYzOkFFlc5V3xYLBPXmTLnFC4jCrSwEdEvvhCI6YxikED+XxsMy9rlfZrtmfRQOag++5cGvBAEEj1z6lo67RrS/3ryu5bDrSMbhDrr7eIiN3aUlw7914zkArek9t2kmpc+tqqXfUTlksDUO0zAhqh1+H1WGdEpTKOFuRlNff64bZx7CKDI/OMMm0uWuOnGit+XPE0hdjFuVVuP0APMLUNWqqkz87+GbFAnoMuG+IUPn4oCh+sSqO1lMILbrJbunGoYMgnYRQXM24rzpvmcnEHWCMGM1h2NGGqW993/gxtdSn1fl16Pf1wvLqBje4nilSX3LexgcwqOhwaoxwtP5qL3U2BQPsdQE69sOnSbLrYTDuoB979wCf0JY0V99vAX+mM0Ebl35o9V+crxP+6k1dbHNiFHnLyJ+3ryrrEVNi+nAUL8XmiMv1AgI70ekD1V3NTjithfnpLQugoreWKu4KBND7S4uPiVZ2Hk6O+O9B26LcIl8tOSKvuxY2pwxZSth+NnONBPk3x9ZwWjJCO/MXmkCxbHX6rH+j3itLom1saP/LpwY8hgjoAIGBX9RbR8OrP9+vpFqfssy8LcJ5bLmRw7+1s6gfFY7Sk6zBrQAflhC/KBLhgy2gUTnl+HE6D30BUI6JrBjLU0wupLk19F9rhnKAvuU+FTw55ai5Cd5NB5PcsFvmSKlR3PRNRW1B16AAAADbqO0XkjZlN2kZhUR1uxvSu1CyXC/Y21lNjRzY+SI7TjPH/EVRzVqA5CFloxiJ+3p9h1I6iE1gH/Aab/PTEYymxqvelMAv+kazpY3rNq+jeQBoY25Kg6pjFmufBbruSubUWfuZZ/j+7lYX/yc/YtucpatWQQTuSwidbm8Dqh0sDji7e6fyl+tsFM218x9sqChw6TS9tzuoO7V4AHUtetegj0jGEXyWaFLEQ3CbbXmsu2hcz6iv0gsQerJEA0jYTqXdfp88tYvevXBz8Ybf8Q23yj0mOwrkT+aYgvQzdsufYez7FGA/dSpT4Pr7hDSOMH4chCqMBzc8VmsGjMNu+0ZEin40tXhKw4sfceDY2Uq3RobAXGyTxLo9Zvhq5r7THj5NIMVTnuYh1K1jjqy4TPIjqxqEfnL68PCJCtnQ3XwUPqohHWdRoanOs+oUMNz3OOA9PkAuCXjck3svtyKLyZ3fBywZKlKd9ayydNYoIEXr9sPth+niqiAgnHOAi3ISCgMRcPUM84DuQESDmt4qK2Y0ZT7j7QoHrLe7A5MYs3ba6lIi/kksYyLcUDIMDS0jav5dVOexDQvBzhiuJ1pKRoAejhNJ5AgR/hyCAzhPePWswzRwJvcRsqtlrwByPAHIKmVtMys6sbf4fpgeTzCbVlLmgvqgFs/OhkougB8jloiWxh0L2kWRl9EfOSXDzbHW21eL0khov8Gfu7clFxe7WefeygLhD1YcyY048FHZnTXzarb3s/lnWosPrhy+tK88Lyt9atZF9PGHbPGgtd4p+TOSd89rhb06NTm4SDZnZJjgvmcQVgytMc6WWDFEkOqS+G8WbmqVfsvdHV7Eer5inbGnm0S4Px7k74mfUaSqhoQBX2gOAT/k+MfYwtau9i8GAmPkQSrIDE0gHdUQ0XxUh1i/dX3XjCr+BBuyf3iZfTyk0CSgSbSPc9RVkPUJjkDrd3vUk0e6XfP0R3+rFlNMC3O0nce+1TQ+vpgACijoAAAAAz26+Cepz/oOxlZo7ZjHLsSK3EbHqqJeAz7XDOL33Rx5udKDug/QDM2+LOqvn2FG+AE8cwHCwU1e0adyJqu5guNeLoKuXouI7963oGq9Jc1p98mvXLQhXQiqzDbYzmkm29OgTbKFIktzN04Rs/AG+AgS7YmS0pNysxFf5A+yBp/vha1zx0EZ/IpoyvCGdl6FIF4haFHYxPSNiJbzvdY7edtMAwmEe0hpOf6gNWLU9M7bbSjpMTgUkY9oDcj19fQXZ3ztV+vVUzgB6E9rl0O6wfdk8x025as1ygBp1M1INk8XiiTHEJikBuQovj9Kah6KvRWn97iYrgasVJ05LPKKWJVi+f5w0efQ1LwX9DSHH3axGU2PVeMuAXE1ReSYJm1v1VWhSQ2EtJxEdsOuynEkgMWUtJBOxrRkssyJzL7vS2JGIJAKrQtW0bdbsAFOMG+ikPdHxKWRkAkS8IHlnoxUj5r7loZgye2xpAH3IP7CmV6/FrX6q4n4poSJRXAW+sa7W9tCwGuPUAAAAjyYX8d+ev0ZxVXJNcH7i52byb/LecjsTKV53NN8bOSAizq629Ohj/rt3GP2C4DdpxDwAeEkJnyTmmYnslnL4f82LPRvHPmzlHPLJsrlGP3BzHhM6w+BHgHt24wVADGPI+RLp4HK+PuHDHvPn2dHeik+m1qgTMR6d1CQlnMn0otrLUSlPmvP/48cIFb7H0wx4cM642b2dRdYzXPzZpgLwYcAAAAAAA";
function gradientFor(id){ let h=0; for(const c of id) h=(h*31+c.charCodeAt(0))>>>0; return GRADIENTS[h % GRADIENTS.length]; }
function initials(name){ return name.replace(/University|College|of|\(.*\)/g,'').trim().split(/\s+/).slice(0,2).map(w=>w[0]).join('').toUpperCase(); }
function slugify(s){ return s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,''); }
function fmtFee(n){ if(n==null||n==='') return '—'; return '₹' + Number(n).toLocaleString('en-IN'); }
function fmtFeeLacs(n){ if(n==null||n==='') return '—'; return (Number(n)/100000).toFixed(2) + ' Lacs'; }
function esc(s){ return (s==null?'':String(s)).replace(/[&<>"']/g, c=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function plain(s){ return (s||'').replace(/\s+/g,' ').trim(); }
/* Updates <title>, meta description/keywords, canonical + JSON-LD for the current route.
   Call this once per render() so every page (college, course, blog...) gets its own SEO tags
   without changing the URL scheme — keeps existing hash-based URLs intact for SEO safety. */
const META_DEFAULTS = {
  desc: 'Exampoll helps students discover and compare colleges, universities and online degrees across India and abroad, with free admission counselling.',
  keywords: 'Exampoll, college admission, best colleges in India, online degrees, study abroad, education loan, admission guidance',
  image: 'https://exampoll.online/og-image.png'
};
function clampText(t, max){
  t = plain(t);
  if(t.length <= max) return t;
  const cut = t.slice(0, max-1);
  const sp = cut.lastIndexOf(' ');
  return (sp > max*0.6 ? cut.slice(0, sp) : cut).replace(/[\s,;:.\u2014-]+$/,'') + '\u2026';
}
function clampTitle(t){
  t = plain(t);
  if(t.length <= 65) return t;
  // Too long: drop the middle "\u2014 ..." segment, keep "Name | Exampoll", trim the name if needed.
  const m = t.match(/^(.*?) \u2014 .*? \| (Exampoll)$/);
  if(m){
    const suffix = ' | ' + m[2];
    let name = m[1];
    if((name + suffix).length > 65) name = clampText(name, 65 - suffix.length);
    return name + suffix;
  }
  return clampText(t, 65);
}
function setMeta(title, description, keywords, jsonLd, noindex, extra){
  extra = extra || {};
  title = clampTitle(title);
  document.title = title;
  const site = 'https://exampoll.online';
  const path = (location.pathname || '/').replace(/\/+$/,'');   // no trailing slash
  const canonicalUrl = site + (path || '') + (path ? '' : '/');
  const desc = clampText(description || META_DEFAULTS.desc, 160);
  const img = extra.image || META_DEFAULTS.image;
  const set = (id, attr, val)=>{ const el = document.getElementById(id); if(el && val) el.setAttribute(attr, val); };
  set('meta-desc','content', desc);
  set('meta-keywords','content', keywords || META_DEFAULTS.keywords);
  set('meta-robots','content', noindex ? 'noindex, nofollow' : 'index, follow');
  set('meta-og-title','content', title);
  set('meta-og-desc','content', desc);
  set('meta-og-url','content', canonicalUrl);
  set('meta-og-type','content', extra.type || 'website');
  set('meta-og-image','content', img);
  set('meta-tw-title','content', title);
  set('meta-tw-desc','content', desc);
  set('meta-tw-image','content', img);
  set('meta-canonical','href', canonicalUrl);
  const block = document.getElementById('jsonld-block');
  if(block) block.textContent = jsonLd ? JSON.stringify(jsonLd) : '{}';
}
function notFoundMeta(title, msg){
  // Only mark a page noindex once the real data has loaded. Before that, a
  // real college/blog could look "missing" for a moment and we must not
  // send Google a noindex by mistake.
  if(State.dataReady) setMeta(title, msg, '', null, true);
}
function jsonLdGraph(...items){ return { "@context":"https://schema.org", "@graph": items.filter(Boolean) }; }
function collegeJsonLd(c){
  return {
    "@context":"https://schema.org", "@type":"CollegeOrUniversity",
    "name": c.name, "description": plain(c.description),
    "address": { "@type":"PostalAddress", "addressLocality": c.city, "addressRegion": c.abroad? undefined : c.state, "addressCountry": c.abroad? (c.country||c.state) : "India", "streetAddress": c.address||undefined },
    "foundingDate": String(c.established||'')
  };
}
function debounce(fn, ms){
  let t;
  return function(...args){ clearTimeout(t); t = setTimeout(()=>fn.apply(this,args), ms); };
}
// Full-page re-render is somewhat heavy (it rebuilds the whole #app
// innerHTML), so search boxes debounce it instead of firing on every
// single keystroke — this removes the typing lag people were feeling.
const debouncedRender = debounce(()=>render(), 180);
function onListingSearchInput(v){ State.listingFilters.q = v; debouncedRender(); }
function onEnquirySearchInput(v){ State.enquiryFilters.q = v; debouncedRender(); }
function uid(p){ return p + '_' + Math.random().toString(36).slice(2,9); }

/* ---------------- Seed data ---------------- */
function seedCourseCatalog(){
  return [
    {id:'crs-mba', name:'MBA', level:'PG', duration:'2 Years'},
    {id:'crs-bba', name:'BBA', level:'UG', duration:'3 Years'},
    {id:'crs-bca', name:'BCA', level:'UG', duration:'3 Years'},
    {id:'crs-mca', name:'MCA', level:'PG', duration:'2 Years'},
    {id:'crs-btech-cse', name:'B.Tech (CSE)', level:'UG', duration:'4 Years'},
    {id:'crs-btech-me', name:'B.Tech (Mechanical)', level:'UG', duration:'4 Years'},
    {id:'crs-bcom', name:'B.Com (Hons)', level:'UG', duration:'3 Years'},
    {id:'crs-ba-jmc', name:'BA (Journalism & Mass Comm)', level:'UG', duration:'3 Years'},
    {id:'crs-online-mba', name:'Online MBA', level:'PG', duration:'2 Years'},
    {id:'crs-mtech-cse', name:'M.Tech (CSE)', level:'PG', duration:'2 Years'},
    {id:'crs-ma-eco', name:'MA (Economics)', level:'PG', duration:'2 Years'},
    {id:'crs-online-bba', name:'Online BBA', level:'UG', duration:'3 Years'},
  ];
}
function seedColleges(){
  const mk = (name, city, state, type, est, rating, courses, highlights, abroad) => {
    const id = uid('col');
    const onlineDegree = courses.some(c=>c.mode==='Online');
    return { id, slug: slugify(name), name, city, state, country: abroad? state : '', type, established: est, rating, abroad: !!abroad, onlineDegree,
      address: '', imageUrl: '', reviewCount: Math.floor(80 + Math.random()*900), ranking: '', brochureUrl: '',
      placement: `${name} runs a dedicated placement cell that works with recruiters across sectors relevant to its programmes; average and highest packages vary by course and batch — an Exampoll counsellor can share the latest placement report.`,
      admissionProcess: `Admissions at ${name} are typically based on qualifying exam scores, academic record and, for select programmes, a personal interview. Intake for most programmes opens in the months leading up to the academic session.`,
      description: `${name} is a ${type.toLowerCase()} institution in ${city}, ${state}, offering undergraduate and postgraduate programmes across management, technology and commerce. Exampoll counsellors can walk you through eligibility, intake and campus specifics.`,
      highlights, published: true,
      courses: courses.map(c => ({ courseId:c.id, duration:c.duration, fee:c.fee, mode:c.mode||'Full-time' })) };
  };
  const C = id => ({id});
  return [
    mk('Amity University','Noida','Uttar Pradesh','Private',2005,4.6,
      [{...C('crs-mba'),duration:'2 Years',fee:980000},{...C('crs-bba'),duration:'3 Years',fee:420000},
       {...C('crs-bca'),duration:'3 Years',fee:390000},{...C('crs-btech-cse'),duration:'4 Years',fee:1450000},
       {...C('crs-mca'),duration:'2 Years',fee:460000}],
      ['NAAC A+ accredited','120-acre residential campus','Strong corporate placement cell','Dedicated international exchange programmes']),
    mk('Manipal University Jaipur','Jaipur','Rajasthan','Deemed',2011,4.5,
      [{...C('crs-btech-cse'),duration:'4 Years',fee:1280000},{...C('crs-bba'),duration:'3 Years',fee:660000},
       {...C('crs-mba'),duration:'2 Years',fee:890000},{...C('crs-bca'),duration:'3 Years',fee:540000}],
      ['Part of the Manipal group of institutions','Industry-aligned curriculum','On-campus hostel for all years','Active start-up incubation cell']),
    mk('Lovely Professional University','Phagwara','Punjab','Private',2005,4.4,
      [{...C('crs-btech-cse'),duration:'4 Years',fee:820000},{...C('crs-bba'),duration:'3 Years',fee:390000},
       {...C('crs-mba'),duration:'2 Years',fee:560000},{...C('crs-bca'),duration:'3 Years',fee:310000},
       {...C('crs-bcom'),duration:'3 Years',fee:270000}],
      ["One of India's largest single-campus universities",'600+ recruiters visit every year','Extensive scholarship programme','Multi-disciplinary elective system']),
    mk('Chandigarh University','Mohali','Punjab','Private',2012,4.5,
      [{...C('crs-btech-cse'),duration:'4 Years',fee:790000},{...C('crs-bba'),duration:'3 Years',fee:360000},
       {...C('crs-mba'),duration:'2 Years',fee:520000},{...C('crs-mca'),duration:'2 Years',fee:380000}],
      ['Ranked among top private universities','Sector-specific centres of excellence','Strong placement record in IT','Modern hostel & sports infrastructure']),
    mk('Sharda University','Greater Noida','Uttar Pradesh','Private',1996,4.3,
      [{...C('crs-mba'),duration:'2 Years',fee:680000},{...C('crs-btech-cse'),duration:'4 Years',fee:960000},
       {...C('crs-bba'),duration:'3 Years',fee:340000},{...C('crs-bca'),duration:'3 Years',fee:290000}],
      ['63-acre green campus','Multi-disciplinary international faculty','NAAC A+ accredited','On-campus medical university & hospital']),
    mk('Galgotias University','Greater Noida','Uttar Pradesh','Private',2011,4.2,
      [{...C('crs-btech-cse'),duration:'4 Years',fee:720000},{...C('crs-bba'),duration:'3 Years',fee:310000},
       {...C('crs-mba'),duration:'2 Years',fee:490000},{...C('crs-bca'),duration:'3 Years',fee:260000}],
      ['Consistent placement growth in IT/ITeS','Modern smart classrooms','Industry MoUs for internships','Active technical fests & clubs']),
    mk('Bennett University','Greater Noida','Uttar Pradesh','Private',2016,4.6,
      [{...C('crs-btech-cse'),duration:'4 Years',fee:1680000},{...C('crs-mba'),duration:'2 Years',fee:1120000},
       {...C('crs-bba'),duration:'3 Years',fee:690000}],
      ['Founded by the Times Group','Small batch, high faculty-student ratio','Strong media & tech industry ties','Research-oriented curriculum']),
    mk('UPES','Dehradun','Uttarakhand','Private',2003,4.5,
      [{...C('crs-btech-cse'),duration:'4 Years',fee:1560000},{...C('crs-mba'),duration:'2 Years',fee:980000},
       {...C('crs-bba'),duration:'3 Years',fee:620000},{...C('crs-btech-me'),duration:'4 Years',fee:1340000}],
      ['Specialised energy & design schools','Strong core-sector placements','Scenic hill-station campus','Dedicated career services centre']),
    mk('Graphic Era University','Dehradun','Uttarakhand','Deemed',1993,4.3,
      [{...C('crs-btech-cse'),duration:'4 Years',fee:680000},{...C('crs-mba'),duration:'2 Years',fee:390000},
       {...C('crs-bca'),duration:'3 Years',fee:240000},{...C('crs-mca'),duration:'2 Years',fee:280000}],
      ['NAAC A+ accredited','Long-standing placement partnerships','Affordable fee structure','Well-established alumni network']),
    mk('GD Goenka University','Gurugram','Haryana','Private',2013,4.0,
      [{...C('crs-bba'),duration:'3 Years',fee:450000},{...C('crs-mba'),duration:'2 Years',fee:580000},
       {...C('crs-ba-jmc'),duration:'3 Years',fee:320000}],
      ['NCR-based campus close to Delhi','Focus on media & liberal arts','Practical, studio-based learning','Small, mentor-led cohorts']),
    mk('K.R. Mangalam University','Gurugram','Haryana','Private',2013,4.1,
      [{...C('crs-bba'),duration:'3 Years',fee:380000},{...C('crs-btech-cse'),duration:'4 Years',fee:640000},
       {...C('crs-mba'),duration:'2 Years',fee:460000}],
      ['Located in the Gurugram corporate belt','Placement tie-ups with NCR firms','Emphasis on skill-based electives','Modern residential campus']),
    mk('Vivekananda Global University','Jaipur','Rajasthan','Private',2012,3.9,
      [{...C('crs-bba'),duration:'3 Years',fee:270000},{...C('crs-bca'),duration:'3 Years',fee:220000},
       {...C('crs-bcom'),duration:'3 Years',fee:190000}],
      ['Affordable, accessible fee structure','Regional placement drives','Compact, walkable campus','Personal mentoring for first-gen students']),
    mk('Jain (Deemed-to-be University)','Bangalore','Karnataka','Deemed',1990,4.4,
      [{...C('crs-mba'),duration:'2 Years',fee:760000},{...C('crs-bba'),duration:'3 Years',fee:420000},
       {...C('crs-bca'),duration:'3 Years',fee:310000},{...C('crs-online-mba'),duration:'2 Years',fee:180000,mode:'Online'}],
      ['UGC-recognised deemed university','Strong online & on-campus mix','Bangalore tech-corridor placements','Flexible programme formats']),
    mk('Presidency University','Bangalore','Karnataka','Private',2013,4.2,
      [{...C('crs-btech-cse'),duration:'4 Years',fee:880000},{...C('crs-bba'),duration:'3 Years',fee:360000},
       {...C('crs-mba'),duration:'2 Years',fee:540000}],
      ['Bangalore tech-ecosystem access','Modern labs & innovation centre','Industry-integrated capstone projects','Growing placement partner base']),
    mk('Alliance University','Bangalore','Karnataka','Deemed',2010,4.3,
      [{...C('crs-mba'),duration:'2 Years',fee:1020000},{...C('crs-bba'),duration:'3 Years',fee:560000},
       {...C('crs-btech-cse'),duration:'4 Years',fee:940000}],
      ['Renowned Alliance School of Business','Global immersion programmes','Case-study driven pedagogy','Active corporate mentorship network']),

    // Study Abroad — foreign universities
    mk('University of Toronto','Toronto','Canada','Foreign',1827,4.8,
      [{...C('crs-mba'),duration:'2 Years',fee:6500000},{...C('crs-mtech-cse'),duration:'2 Years',fee:5200000}],
      ["Consistently ranked among the world's top 25 universities",'Strong pathway to Canadian PR post-graduation','Extensive scholarships for international students','Large, active South Asian student community'], true),
    mk('University of Melbourne','Melbourne','Australia','Foreign',1853,4.7,
      [{...C('crs-mba'),duration:'2 Years',fee:5800000},{...C('crs-ma-eco'),duration:'2 Years',fee:4200000}],
      ['Top-ranked Australian university globally','2-4 year post-study work visa pathway','Dedicated international student support office','Global alumni network across 190+ countries'], true),
    mk('University of Manchester','Manchester','United Kingdom','Foreign',1824,4.6,
      [{...C('crs-mba'),duration:'1 Year',fee:4600000},{...C('crs-mtech-cse'),duration:'1 Year',fee:3900000}],
      ["1-year master's programmes save on living costs",'Graduate Route offers 2-year UK post-study visa','Triple-accredited business school','Strong industry ties across Europe'], true),
    mk('National University of Singapore','Singapore','Singapore','Foreign',1905,4.8,
      [{...C('crs-mba'),duration:'1.5 Years',fee:5200000},{...C('crs-mca'),duration:'2 Years',fee:3600000}],
      ["Asia's top-ranked university","Close to India — shorter, cheaper flights home",'Strong fintech and tech industry placements','Multicultural, English-medium campus'], true),
    mk('University of Waterloo','Waterloo','Canada','Foreign',1957,4.5,
      [{...C('crs-mtech-cse'),duration:'2 Years',fee:4800000},{...C('crs-online-mba'),duration:'1 Year',fee:2200000}],
      ['Renowned co-op work-integrated learning model','Top choice for tech and engineering employers','Strong ties to Waterloo/Toronto tech corridor','Global reputation in computer science'], true),
    mk('RMIT University','Melbourne','Australia','Foreign',1887,4.2,
      [{...C('crs-bba'),duration:'3 Years',fee:3600000},{...C('crs-mba'),duration:'2 Years',fee:4400000}],
      ['Practice-based, industry-connected curriculum','Relatively affordable among Australian universities','Vibrant Melbourne campus life','Strong design, business and tech programmes'], true),
  ];
}

function seedBlogs(){
  const mk = (title, excerpt, content, keywords) => ({
    id: uid('blog'), slug: slugify(title), title, excerpt, content,
    metaTitle: '', metaDescription: '', metaKeywords: keywords||'',
    coverImage: '', coverGradient: gradientForSeed(title),
    author: 'Exampoll Team', published: true, date: new Date().toISOString()
  });
  return [
    mk('How to Choose the Right College in 2026','A practical checklist covering fees, placements, location and course fit before you shortlist any college.',
      'Choosing a college is one of the biggest decisions a student makes. Start by listing your budget range, preferred course, and cities you are open to. Then compare placement records and alumni outcomes rather than just brand name. Finally, always talk to a counsellor or current student before finalising — brochures rarely tell the full story.',
      'how to choose a college, college selection tips, best college for me'),
    mk('Online Degrees vs On-Campus: What Should You Pick?','UGC-recognised online degrees are now valid for most government jobs — here is how to decide between online and on-campus.',
      'Online degrees have grown rapidly and, when UGC-entitled, carry the same recognition as regular degrees for most purposes. They suit working professionals or students who need flexibility. On-campus programmes, however, offer networking, campus placements and hands-on labs that online formats cannot fully replicate. Consider your goals and current commitments before choosing.',
      'online degree vs on campus, ugc online degree, online degree recognition'),
    mk('Study Abroad on a Budget: Countries Worth Considering','Not every study-abroad journey needs a huge loan — some countries offer strong ROI with lower costs.',
      'Countries like Germany and parts of Canada offer relatively lower tuition with strong post-study work visa pathways. Scholarships, part-time work rights, and 1-year master\'s programmes (like in the UK) can also significantly reduce the total cost of studying abroad. Always factor in living costs and visa fees when budgeting.',
      'study abroad on a budget, cheap countries to study abroad, affordable study abroad')
  ];
}
function gradientForSeed(s){ let h=0; for(const c of s) h=(h*31+c.charCodeAt(0))>>>0; return GRADIENTS[h % GRADIENTS.length]; }

/* ---------------- State ---------------- */
// Sample colleges/blogs are only for local preview (localhost or opened from disk).
// On the live site the page shows real data or nothing, never invented listings.
const IS_PREVIEW = location.protocol === 'file:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
const State = {
  colleges: [], catalog: [], enquiries: [], blogs: [], adminAuthed:false,
  route:'/', enquiryCtx:null, listingFilters:{ city:'', courseId:'', level:'', fee:'', type:'', popularOnly:false, q:'' },
  listingSort:'popular', mobileNavOpen:false, adminSection:'overview', adminEditingCollege:null, adminEditingCourse:null,
  adminEditingBlog:null, enquiryFilters:{status:'', q:''}, compareIds:[], compareOpen:false,
  settings:{ studentsGuided:'10,000+' },
  cuetConfig:null,
  cuetContent:null,
  dataReady:false,
  courseTab:'UG',
  homeSort:'top'
};

/* ---------------- Supabase client ---------------- */
const SUPABASE_URL = "https://nlwcbbhxucwujfwzktbw.supabase.co";
const SUPABASE_KEY = "sb_publishable_NZlpg5xrxXWVzIsQ3hfMrw_T76VEd_T";
if(typeof window.supabase === 'undefined'){
  document.getElementById('app').innerHTML = '<div style="min-height:60vh;display:flex;align-items:center;justify-content:center;text-align:center;padding:20px;font-family:sans-serif;color:#5B5A72;"><div><h2 style="color:#14123B;margin-bottom:10px;">Could not load Exampoll</h2><p>The Supabase library failed to load — check your internet connection and refresh the page.</p></div></div>';
  throw new Error('Supabase library not loaded');
}
const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

/* ---------------- Storage layer (Supabase-backed) ---------------- */
const CACHE_KEY = 'exampoll_cache_v1';

function loadFromCache(){
  try{
    const raw = localStorage.getItem(CACHE_KEY);
    if(!raw) return false;
    const parsed = JSON.parse(raw);
    if(parsed && parsed.catalog && parsed.colleges){
      State.catalog = parsed.catalog;
      State.colleges = parsed.colleges;
      State.blogs = parsed.blogs || [];
      return true;
    }
  }catch(e){}
  return false;
}
function saveToCache(){
  try{ localStorage.setItem(CACHE_KEY, JSON.stringify({ catalog: State.catalog, colleges: State.colleges, blogs: State.blogs, t: Date.now() })); }catch(e){}
}

async function loadAll(){
  // Fire all network calls in parallel instead of one-by-one — this alone
  // cuts perceived load time roughly 3x since each round trip used to be
  // awaited sequentially.
  const coursesP = sb.from('courses').select('*').order('name').then(r=>r, e=>({error:e}));
  const collegesP = sb.from('colleges').select('*, college_courses(course_id,duration,fee,mode)').order('name').then(r=>r, e=>({error:e}));
  const blogsP = sb.from('blogs').select('*').order('created_at', {ascending:false}).then(r=>r, e=>({error:e}));
  const settingsP = sb.from('site_settings').select('*').then(r=>r, e=>({error:e}));
  const sessionP = sb.auth.getSession().then(r=>r, e=>({error:e}));

  const [coursesRes, collegesRes, blogsRes, settingsRes, sessionRes] = await Promise.all([coursesP, collegesP, blogsP, settingsP, sessionP]);

  try{
    const rows = settingsRes && settingsRes.data;
    if(rows && rows.length){
      rows.forEach(r=>{
        if(r.key==='students_guided') State.settings.studentsGuided = r.value;
        if(r.key==='cuet_config'){ try{ State.cuetConfig = Object.assign({}, CUET_DEFAULTS, JSON.parse(r.value)); }catch(e){} }
        if(r.key==='cuet_content'){ try{ State.cuetContent = JSON.parse(r.value); }catch(e){} }
      });
    }
  }catch(e){ /* keep defaults if the site_settings table isn't set up yet */ }

  try{
    const blogs = blogsRes && blogsRes.data;
    if(blogs && blogs.length){
      State.blogs = blogs.map(b=>({ id:b.id, slug:b.slug, title:b.title, excerpt:b.excerpt, content:b.content,
        metaTitle: b.meta_title||'', metaDescription: b.meta_description||'', metaKeywords: b.meta_keywords||'',
        coverImage: b.cover_image||'', coverGradient: gradientForSeed(b.title), author: b.author||'Exampoll Team',
        published: b.published!==false, date: b.created_at }));
    }
    // Same fix as colleges below: never auto-write fake seed blog posts into
    // the live database just because a fetch came back empty.
  }catch(e){ /* keep whatever was already loaded; never fabricate blog posts */ }

  try{
    const courses = coursesRes && coursesRes.data;
    if(courses && courses.length){
      State.catalog = courses.map(c=>({ id:c.id, name:c.name, level:c.level, duration:c.duration }));
    } else if(!State.catalog.length){
      State.catalog = seedCourseCatalog();
      saveCatalog();
    }
  }catch(e){ if(!State.catalog.length) State.catalog = seedCourseCatalog(); }

  try{
    const colleges = collegesRes && collegesRes.data;
    if(colleges && colleges.length){
      State.colleges = colleges.map(c=>({
        id:c.id, slug:c.slug, name:c.name, city:c.city, state:c.state, country: c.country||'', type:c.type,
        established:c.established, rating:Number(c.rating), description:c.description,
        highlights: c.highlights || [], published: c.published, abroad: !!c.abroad,
        onlineDegree: !!c.online_degree, address: c.address||'', imageUrl: c.image_url||'',
        reviewCount: c.review_count||0, ranking: c.ranking||'', brochureUrl: c.brochure_url||'',
        placement: c.placement||'', admissionProcess: c.admission_process||'',
        cuetAccepted: !!c.cuet_accepted, cuetDetails: c.cuet_details || {},
        courses: (c.college_courses||[]).map(cc=>({ courseId: cc.course_id, duration: cc.duration, fee: Number(cc.fee), mode: cc.mode }))
      }));
    }
    // NOTE: we used to auto-generate 21 fake demo colleges (seedColleges())
    // and write them straight into the live Supabase table whenever a fetch
    // came back empty. That meant a single network hiccup could silently
    // insert fake listings into the real database. We no longer do that —
    // an empty/failed fetch just means the public pages show nothing until
    // the next successful load. Seed data is only used for local preview
    // testing (see the bottom of this file), never written to Supabase.
  }catch(e){ /* keep whatever was already loaded; never fabricate colleges */ }

  try{
    const session = sessionRes && sessionRes.data;
    // IMPORTANT: admin logs in with email+password. Students will soon verify their
    // mobile via OTP too, which also creates a Supabase Auth session — but that
    // session has no email, only a phone. Only an email-bearing session counts as admin.
    const su = session && session.session && session.session.user;
    State.adminAuthed = false; State.student.user = null;
    if(su){
      let isAdm = false;
      try{ const r = await sb.rpc('is_admin'); isAdm = r && r.data === true; }catch(e){}
      State.adminAuthed = isAdm;
      if(!isAdm){ const md = su.user_metadata||{}; State.student.user = { id:su.id, email:su.email||'', name:md.full_name||md.name||'', avatar:md.avatar_url||md.picture||'' }; }
    }
  }catch(e){ State.adminAuthed = false; }
  if(State.student.user){ try{ await studentLoad(); }catch(e){} }

  saveToCache();

  State.enquiries = [];
  if(State.adminAuthed){
    try{
      const { data: enquiries } = await sb.from('enquiries').select('*').order('created_at', { ascending:false });
      State.enquiries = (enquiries||[]).map(e=>({ id:e.id, name:e.name, mobile:e.mobile, email:e.email, course:e.course, college:e.college, location:e.location, qualification:e.qualification, message:e.message, status:e.status, date:e.created_at }));
    }catch(e){}
  }
}
async function saveColleges(){
  try{
    for(const c of State.colleges){
      const row = { id:c.id, slug:c.slug, name:c.name, city:c.city, state:c.state, country:c.country||'', type:c.type, established:c.established, rating:c.rating, description:c.description, highlights:c.highlights, published:c.published, abroad:!!c.abroad, online_degree:!!c.onlineDegree, address:c.address||'', image_url:c.imageUrl||'', placement:c.placement||'', admission_process:c.admissionProcess||'', review_count:c.reviewCount||0, ranking:c.ranking||'', brochure_url:c.brochureUrl||'', cuet_accepted:!!c.cuetAccepted, cuet_details:c.cuetDetails||null };
      const { error: e1 } = await sb.from('colleges').upsert(row);
      if(e1) throw e1;
      await sb.from('college_courses').delete().eq('college_id', c.id);
      if(c.courses && c.courses.length){
        const rows = c.courses.map(cc=>({ college_id:c.id, course_id:cc.courseId, duration:cc.duration, fee:cc.fee, mode:cc.mode }));
        const { error: e2 } = await sb.from('college_courses').insert(rows);
        if(e2) throw e2;
      }
    }
  }catch(e){ showToast('Could not save — try again'); }
}
async function saveCatalog(){
  try{
    for(const c of State.catalog){
      const { error } = await sb.from('courses').upsert({ id:c.id, name:c.name, level:c.level, duration:c.duration });
      if(error) throw error;
    }
  }catch(e){ showToast('Could not save — try again'); }
}
async function saveSetting(key, value){
  try{
    const { error } = await sb.from('site_settings').upsert({ key, value });
    if(error) throw error;
    return true;
  }catch(e){ showToast('Could not save setting — check the site_settings table exists'); return false; }
}
async function saveBlogs(){
  try{
    for(const b of State.blogs){
      const { error } = await sb.from('blogs').upsert({
        id:b.id, slug:b.slug, title:b.title, excerpt:b.excerpt, content:b.content,
        meta_title: b.metaTitle||'', meta_description: b.metaDescription||'', meta_keywords: b.metaKeywords||'',
        cover_image: b.coverImage||'', author: b.author||'Exampoll Team', published:b.published
      });
      if(error) throw error;
    }
  }catch(e){ showToast('Could not save — try again'); }
}
async function deleteBlogRow(id){ try{ await sb.from('blogs').delete().eq('id', id); }catch(e){ showToast('Could not delete — try again'); } }
async function deleteCollegeRow(id){ try{ await sb.from('colleges').delete().eq('id', id); }catch(e){ showToast('Could not delete — try again'); } }
async function deleteCourseRow(id){ try{ await sb.from('courses').delete().eq('id', id); }catch(e){ showToast('Could not delete — try again'); } }

/* ---------------- Helpers over data ---------------- */
function courseName(id){ const c = State.catalog.find(x=>x.id===id); return c? c.name : id; }
function courseLevel(id){ const c = State.catalog.find(x=>x.id===id); return c? c.level : ''; }
function collegeById(id){ return State.colleges.find(c=>c.id===id); }
function publishedColleges(){ return State.colleges.filter(c=>c.published); }
function abroadColleges(){ return publishedColleges().filter(c=>c.abroad); }
function onlineDegreeColleges(){ return publishedColleges().filter(c=>c.onlineDegree || (c.courses||[]).some(x=>x.mode==='Online')); }
function collegesForCourse(courseId){ return publishedColleges().filter(c=> c.courses.some(x=>x.courseId===courseId)); }
function minFee(college){ return college.courses.length? Math.min(...college.courses.map(c=>c.fee||Infinity)) : null; }
function uniqueCities(){ return [...new Set(State.colleges.map(c=>c.city))].sort(); }

/* ---------------- Router ---------------- */
window.addEventListener('popstate', ()=>{ State.route = currentPath(); State.mobileNavOpen=false; render(); window.scrollTo(0,0); });
function currentPath(){
  // When this file is opened directly (file:// or a phone's content:// download
  // link) there is no real server, so location.pathname is a filesystem path,
  // not "/". Treat that as the homepage instead of showing a false 404 — real
  // path-based routing only applies once the site is actually deployed.
  if(location.protocol !== 'http:' && location.protocol !== 'https:') return '/';
  return location.pathname || '/';
}
function go(path){
  State.mobileNavOpen = false; // any navigation (including a mobile-menu link) closes the drawer
  if(currentPath()===path){ State.route=path; render(); window.scrollTo(0,0); return; }
  try{ history.pushState(null, '', path); }catch(e){ /* file:// or content:// — can't change the address bar, still switch the in-app view below */ }
  State.route = path; render(); window.scrollTo(0,0);
}
function setCourseTab(level){ State.courseTab = level; render(); }
function setHomeSort(key){ State.homeSort = key; render(); }
// Intercept clicks on internal links (href starting with "/") so navigation
// uses pushState instead of a full page reload. External links, tel:, mailto:
// and target="_blank" links are left alone. Attached once — survives re-renders
// because #app's innerHTML is replaced but this listener lives on document.
document.addEventListener('click', function(e){
  const a = e.target.closest('a[href]');
  if(!a || a.hasAttribute('data-native')) return;
  const href = a.getAttribute('href');
  if(!href || href.charAt(0) !== '/' || a.target === '_blank' || a.hasAttribute('download')) return;
  e.preventDefault();
  go(href);
});
function filterByCity(city){
  State.listingFilters = { city, courseId:'', level:'', fee:'', type:'', popularOnly:false, q:'' };
  go('/colleges');
}

/* ---------------- Toast ---------------- */
let toastTimer=null;
function showToast(msg){
  const t = document.getElementById('toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(()=>t.classList.remove('show'), 2400);
}

/* ================= RENDER: SHELL ================= */
function render(){
  const app = document.getElementById('app');
  const route = State.route;
  // /cuet is the standalone static page cuet.html. If the host ignores _redirects, hand off to it.
  if(/^https?:/.test(location.protocol)){
    const sp = String(route||'').replace(/\/+$/,'');
    if(sp === '/cuet'){ location.replace('/cuet.html' + (location.search||'')); return; }
    if(sp === '/exams'){ location.replace('/exams/index.html'); return; }
    if(/^\/(exams\/[a-z0-9-]+|ielts-preparation|job-ready-programs|job-ready-programs\/[a-z0-9-]+|cuet-[a-z0-9-]+)$/.test(sp)){ location.replace(sp + '.html' + (location.search||'')); return; }
  }

  // Preserve focus + cursor position across re-renders. render() rebuilds
  // #app's innerHTML from scratch every time, which used to yank focus
  // out of whatever input the person was typing in (e.g. the search box
  // would drop focus after every single keystroke). We snapshot the
  // focused element's id + selection here and restore it at the end.
  const active = document.activeElement;
  let focusInfo = null;
  if(active && app.contains(active) && active.id && (active.tagName==='INPUT'||active.tagName==='TEXTAREA'||active.tagName==='SELECT')){
    focusInfo = { id: active.id, start: active.selectionStart, end: active.selectionEnd };
  }

  let body = '';
  if(route === '/' || route === ''){
    body = pageHome();
    setMeta('Exampoll — Find the Right College. Shape Your Future.',
      'Discover and compare colleges, universities, online degrees and study-abroad options. Free, unbiased admission counselling on Exampoll.',
      'best colleges, college admission, online degrees, study abroad, admission counselling');
  }
  else if(route.startsWith('/college/')){
    const c = collegeById(decodeURIComponent(route.split('/college/')[1]));
    if(c) logActivity('view', c.id);
    body = pageCollegeDetail(decodeURIComponent(route.split('/college/')[1]));
    if(c) setMeta(`${c.name} — Fees, Courses, Placement & Admission | Exampoll`,
      `${c.name}, ${[c.city, c.abroad?(c.country||c.state):c.state].filter(Boolean).join(', ')}. ${plain(c.description)}`,
      `${c.name}, ${c.city} colleges, ${(c.courses||[]).map(x=>courseName(x.courseId)).join(', ')}`,
      jsonLdGraph(collegeJsonLd(c), breadcrumb([{name:'Home',hash:'/'},{name:'Colleges',hash:'/colleges'},{name:c.name}]).jsonLd));
    else notFoundMeta('College Not Found | Exampoll','This college listing is unavailable.');
  }
  else if(route === '/online-degrees'){
    body = pageOnlineDegrees();
    setMeta('Online Degrees — UGC Recognised Programmes | Exampoll',
      'Explore UGC-recognised online degree programmes from verified universities — compare fees and courses on Exampoll.',
      'online degree, online mba, online bba, distance education, ugc online degree',
      jsonLdGraph(itemListLd('Online degree colleges', onlineDegreeColleges(), c=>'/college/'+c.id, c=>c.name), odFaqLd()));
  }
  else if(route.startsWith('/colleges')){
    body = pageCollegeListing();
    setMeta('Browse Colleges — Compare Fees & Courses | Exampoll','Search and compare verified colleges across India by city, course, fee range and rating, then get free admission counselling from the Exampoll team.','colleges in india, compare colleges, college fees');
  }
  else if(route === '/courses'){
    body = pageCourses();
    setMeta('Browse Courses — UG, PG & Diploma | Exampoll','Explore UG, PG, diploma and professional courses on Exampoll, see which colleges offer each one, and compare fees before you apply.','courses, ug courses, pg courses, diploma courses', jsonLdGraph(itemListLd('Courses on Exampoll', State.catalog, c=>'/courses/'+c.id, c=>c.name)));
  }
  else if(route.startsWith('/study-abroad/')){
    const country = decodeURIComponent(route.split('/study-abroad/')[1]);
    body = pageStudyAbroad(country);
    if(State.colleges.some(x=>x.abroad && (x.country===country || x.state===country)) || !State.dataReady)
      setMeta(`Study in ${country} — Top Universities & Courses | Exampoll`, `Compare universities, courses and fees for studying in ${country}. Free visa and admission guidance on Exampoll.`, `study in ${country}, universities in ${country}, ${country} student visa`);
    else notFoundMeta('Country Not Found | Exampoll','No universities are listed for this country yet.');
  }
  else if(route === '/study-abroad'){
    body = pageStudyAbroad();
    setMeta('Study Abroad — Top Universities Overseas | Exampoll','Compare foreign universities, courses and fees, with student-visa guidance from Exampoll counsellors.','study abroad, study in canada, study in australia, study abroad counselling', jsonLdGraph(itemListLd('Study abroad universities', abroadColleges(), c=>'/college/'+c.id, c=>c.name)));
  }
  else if(route.startsWith('/courses/')){
    const cId = decodeURIComponent(route.split('/courses/')[1]);
    const crs = State.catalog.find(x=>x.id===cId);
    body = pageCourseColleges(cId);
    if(crs) setMeta(`${crs.name} Colleges — Fees & Admission | Exampoll`, `Colleges offering ${crs.name} (${crs.level}) — compare fees and apply for admission guidance.`, `${crs.name}, ${crs.level} colleges`,
      breadcrumb([{name:'Home',hash:'/'},{name:'Courses',hash:'/courses'},{name:crs.name}]).jsonLd);
    else notFoundMeta('Course Not Found | Exampoll','This course listing is unavailable.');
  }
  else if(route === '/blogs'){
    body = pageBlogs();
    setMeta('Latest Blogs — Admission Tips & Guides | Exampoll','Read the latest articles on college admissions, course comparisons, fees and career guidance from the Exampoll team, written for students and parents.','education blog, admission tips, career guidance');
  }
  else if(route.startsWith('/blog/')){
    const slug = decodeURIComponent(route.split('/blog/')[1]);
    const b = State.blogs.find(x=>x.slug===slug);
    body = pageBlogPost(slug);
    if(b) setMeta(
      b.metaTitle || `${b.title} | Exampoll Blog`,
      b.metaDescription || plain(b.excerpt||b.content),
      b.metaKeywords || '',
      jsonLdGraph(
        { "@type":"BlogPosting","headline":b.title,
          "description":plain(b.metaDescription||b.excerpt), "author":{"@type":"Organization","name":b.author||"Exampoll Team"},
          "datePublished": b.date, "image": b.coverImage||undefined, "publisher":{"@type":"Organization","name":"Exampoll"} },
        breadcrumb([{name:'Home',hash:'/'},{name:'Blogs',hash:'/blogs'},{name:b.title}]).jsonLd
      ), false, { type:'article', image: b.coverImage || undefined });
    else notFoundMeta('Article Not Found | Exampoll','This article is unavailable.');
  }
  else if(route === '/certificates'){
    body = pageCertificates();
    setMeta('Industry Certificate Courses — Skills for Jobs | Exampoll','Explore industry-focused certificate courses in data, marketing, software, finance and more. Get free guidance from an Exampoll counsellor.','industry certificate courses, skill courses, job oriented courses');
  }
  else if(route === '/career-counselling'){
    body = pageCounselling();
    setMeta('Career Counselling from Class 9 to MBA | Exampoll','Free career counselling for every stage: Class 9 and 10, Class 11 and 12, graduation and MBA. Talk to an Exampoll counsellor.','career counselling, stream selection, course after 12th, MBA counselling');
  }
  else if(route === '/education-loan') { body = pageLoan(); setMeta('Education Loan India & Abroad — EMI Calculator | Exampoll','Plan an education loan for college in India or study abroad. Estimate your EMI, see what documents you may need and get free guidance. Approval is decided by the lender.','education loan, education loan india, study abroad loan, education loan emi calculator, student loan india, education loan documents', jsonLdGraph(loanFaqJsonLd(), breadcrumb([{name:'Home',hash:'/'},{name:'Education Loan'}]).jsonLd)); }
  else if(route === '/student') { body = pageStudent(); setMeta('Student Panel | Exampoll','Your Exampoll student panel.','',null,true); }
  else if(route === '/about') { body = pageAbout(); setMeta('About Exampoll — Education & Opportunity Platform, India','Exampoll is an education and opportunity platform in India helping students discover colleges, universities, courses, admissions and careers.','about exampoll, education platform india, college discovery, career opportunities india'); }
  else if(route === '/faqs') { body = pageFAQs(); setMeta('FAQs — Admissions, Fees & Online Degrees | Exampoll', 'Answers to common questions about Exampoll: college comparison, admission guidance, online degrees and study abroad.', 'exampoll faqs, college admission questions, online degree validity', faqJsonLd()); }
  else if(route === '/our-promise') { body = pageOurPromise(); setMeta('Our Promise — No Commission, No Bias | Exampoll','Exampoll never takes commission from colleges to rank them. Read our promise of zero-bias, transparent admission guidance.','unbiased college counselling, no commission college guidance'); }
  else if(route === '/contact') { body = pageSimple('Contact Us', contactCopy()); setMeta('Contact Exampoll — Free Admission Counselling','Get in touch with the Exampoll team for free admission counselling, college shortlisting help and education loan guidance.','contact exampoll, admission counselling, college admission help'); }
  else if(route === '/privacy') { body = pageSimple('Privacy Policy', privacyCopy()); setMeta('Privacy Policy | Exampoll','How Exampoll collects and uses your information when you submit an enquiry, and the choices you have.','exampoll privacy policy'); }
  else if(route === '/terms') { body = pageSimple('Terms & Conditions', termsCopy()); setMeta('Terms & Conditions | Exampoll','Terms and conditions for using Exampoll to discover colleges, courses and admission guidance.','exampoll terms and conditions'); }
  else if(route.startsWith('/admin')) {
    setMeta('Admin', 'Exampoll admin panel.', '', null, true);
    app.innerHTML = pageAdmin();
    attachGlobalHandlers();
    afterRenderHooks();
    restoreFocus(app, focusInfo);
    return;
  }
  else {
    body = pageSimple('Page not found', '<p>Sorry, we could not find the page you are looking for.</p><p><a href="/" style="color:var(--purple);font-weight:700;">Go to the homepage</a> \u00b7 <a href="/colleges" style="color:var(--purple);font-weight:700;">Browse colleges</a> \u00b7 <a href="/education-loan" style="color:var(--purple);font-weight:700;">Education loan</a></p>');
    setMeta('Page Not Found | Exampoll','The page you are looking for does not exist on Exampoll.','',null,true);
  }

  app.innerHTML = header() + body + applyJourney() + footer() + mobileDrawer() + compareBar() + compareModalHtml() + mobileCtaBar();
  document.body.classList.toggle('has-compare-bar', State.compareIds.length>0);
  attachGlobalHandlers();
  afterRenderHooks();
  restoreFocus(app, focusInfo);
}
function restoreFocus(app, focusInfo){
  if(!focusInfo) return;
  const el = document.getElementById(focusInfo.id);
  if(!el || !app.contains(el)) return;
  el.focus();
  if(typeof focusInfo.start === 'number' && el.setSelectionRange){
    try{ el.setSelectionRange(focusInfo.start, focusInfo.end); }catch(e){}
  }
}

function hpCountUp(){
  const els=document.querySelectorAll('[data-count]');
  if(!els.length || State._counted || !('IntersectionObserver' in window) || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  const io=new IntersectionObserver(es=>{ es.forEach(e=>{ if(!e.isIntersecting) return; io.unobserve(e.target); const el=e.target, to=+el.dataset.count, sfx=el.dataset.suffix||''; if(!to) return; State._counted=true; const t0=performance.now(), d=1100; (function tick(t){ const p=Math.min(1,(t-t0)/d), v=Math.round(to*(1-Math.pow(1-p,3))); el.textContent=v.toLocaleString('en-IN')+(p>=1?sfx:''); if(p<1) requestAnimationFrame(tick); })(t0); }); },{threshold:.6});
  els.forEach(el=>io.observe(el));
}
function afterRenderHooks(){
  hpCountUp();
  document.querySelectorAll('[data-nav]').forEach(el=>{
    if(el.getAttribute('href') === State.route || (State.route==='/'||State.route==='') && el.getAttribute('href')==='/') el.classList.add('active');
  });
}

function attachGlobalHandlers(){
  const searchForms = document.querySelectorAll('form[data-role="hero-search"]');
  searchForms.forEach(f=> { f.onsubmit = (e)=>{ e.preventDefault(); const act=f.querySelector('.hs-i.on'); if(act){ hsPick(act); return; } const v = f.querySelector('input').value.trim(); State.listingFilters.q = v; if(v) logActivity('search', v); go('/colleges'); }; hsInit(f); });
}
/* ===== Hero search suggestions (courses + colleges) ===== */
function hsPick(el){ const t=el.dataset.t, id=el.dataset.id; const f=el.closest('form'); const dd=f&&f.querySelector('.hs-dd'); if(dd) dd.hidden=true; if(t==='c'){ logActivity('search', el.dataset.n||''); go('/courses/'+id); } else { go('/college/'+id); } }
function hsInit(f){
  const inp=f.querySelector('input'); if(!inp) return;
  let dd=f.querySelector('.hs-dd'); if(!dd){ dd=document.createElement('div'); dd.className='hs-dd'; dd.hidden=true; f.appendChild(dd); }
  inp.setAttribute('autocomplete','off');
  const paint=()=>{
    const v=inp.value.trim().toLowerCase();
    const gen=v.length>=3&&('courses'.startsWith(v)||/^(all |show |list )?(courses?|degrees?|programs?|programmes?)$/.test(v));
    const tk=v.split(/\s+/).filter(t=>t&&!/^(courses?|degrees?|programs?|programmes?|in|for|of)$/.test(t));
    const all=gen||(!!v&&!tk.length);
    const cs=(State.catalog||[]).filter(c=>{ if(!v||all) return true; const h=(c.name+' '+(c.level||'')+' '+(c.duration||'')).toLowerCase(); return tk.every(t=>h.includes(t)); }).slice(0,(v&&!all)?6:all?12:8);
    const cl=(v&&!all)?publishedColleges().filter(c=>{ const h=(c.name+' '+(c.city||'')+' '+(c.state||'')+' '+(c.country||'')).toLowerCase(); return tk.length&&tk.every(t=>(t.length>=3||/^\d+$/.test(t))&&h.includes(t)); }).slice(0,5):[];
    if(!cs.length&&!cl.length){ dd.innerHTML='<div class="hs-none">No match. Press Search to see all colleges.</div>'; dd.hidden=false; return; }
    dd.innerHTML=(cs.length?`<div class="hs-h">${(v&&!all)?'Courses':all?'All courses':'Popular courses'}</div>`+cs.map(c=>`<div class="hs-i" data-t="c" data-id="${esc(c.id)}" data-n="${esc(c.name)}"><span class="hs-ic">${hvCourseIcon(c.name)}</span><span class="hs-tx"><b>${esc(c.name)}</b><small>${esc([c.level,c.duration].filter(Boolean).join(' · '))}</small></span></div>`).join(''):'')
      +(cl.length?'<div class="hs-h">Colleges</div>'+cl.map(c=>`<div class="hs-i" data-t="k" data-id="${esc(c.id)}"><span class="hs-ic hs-ck"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10l9-5 9 5-9 5-9-5zM7 12.5V17c0 1.5 2.2 3 5 3s5-1.5 5-3v-4.5"/></svg></span><span class="hs-tx"><b>${esc(c.name)}</b><small>${esc([c.city,c.abroad?(c.country||c.state):c.state].filter(Boolean).join(', '))}</small></span></div>`).join(''):'');
    dd.hidden=false;
  };
  inp.addEventListener('focus',paint); inp.addEventListener('input',paint);
  inp.addEventListener('keydown',e=>{
    if(dd.hidden) return; const items=[...dd.querySelectorAll('.hs-i')]; if(!items.length) return;
    let i=items.findIndex(x=>x.classList.contains('on'));
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){ e.preventDefault(); items.forEach(x=>x.classList.remove('on')); i=e.key==='ArrowDown'?(i+1)%items.length:(i<=0?items.length-1:i-1); items[i].classList.add('on'); items[i].scrollIntoView({block:'nearest'}); }
    else if(e.key==='Escape'){ dd.hidden=true; }
  });
  dd.addEventListener('mousedown',e=>{ const it=e.target.closest('.hs-i'); if(it){ e.preventDefault(); hsPick(it); } });
  document.addEventListener('mousedown',e=>{ if(!f.contains(e.target)) dd.hidden=true; });
}

/* ===== Student panel ===== */
State.student = State.student || { user:null, profile:null, shortlist:(function(){ try{ return JSON.parse(localStorage.getItem('ex_short')||'[]'); }catch(e){ return []; } })(), attempts:[], enquiries:[], activity:[], tab:'overview', editing:false, saving:false, skip:false };
function stuPre(k){ const S=State.student||{}, u=S.user, p=S.profile||{}; if(!u) return ''; if(k==='name') return p.name||u.name||''; if(k==='email') return u.email||p.email||''; if(k==='phone') return p.phone||''; return ''; }
function stuInitial(){ const u=State.student.user; const n=(State.student.profile&&State.student.profile.name)||(u&&(u.name||u.email))||'S'; return esc(String(n).trim().charAt(0).toUpperCase()); }
function studentChip(){
  return '';
  const u=State.student.user;
  return u ? `<a href="/student" class="stu-chip" title="My student panel">${u.avatar?`<img src="${esc(u.avatar)}" alt="" referrerpolicy="no-referrer">`:stuInitial()}<span>My panel</span></a>`
           : `<a href="/student" class="hdr-login"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 5-6 8-6s6.500 2 8 6"/></svg><span>Login</span></a>`;
}
async function studentGoogle(){
  try{
    const { error } = await sb.auth.signInWithOAuth({ provider:'google', options:{ redirectTo: location.origin + '/student' } });
    if(error) throw error;
  }catch(e){ showToast('Google login is not switched on yet. Please try again later.'); }
}
async function studentLogout(){
  try{ await sb.auth.signOut(); }catch(e){}
  State.student = { user:null, profile:null, shortlist:[], attempts:[], enquiries:[], activity:[], tab:'overview', editing:false, saving:false, skip:false };
  go('/');
}
async function studentLoad(){
  const u=State.student.user; if(!u) return;
  const [p,sl,at,en,ac] = await Promise.all([
    sb.from('student_profiles').select('*').eq('user_id',u.id).limit(1).then(r=>r,e=>({data:null})),
    sb.from('student_shortlist').select('college_id,created_at').order('created_at',{ascending:false}).then(r=>r,e=>({data:[]})),
    sb.from('cuet_attempts').select('id,created_at,stream,subject,score,score_pct,correct,wrong,skipped,total').eq('user_id',u.id).order('created_at',{ascending:false}).limit(50).then(r=>r,e=>({data:[]})),
    sb.from('enquiries').select('id,course,college,status,created_at').eq('user_id',u.id).order('created_at',{ascending:false}).then(r=>r,e=>({data:[]})),
    sb.from('student_activity').select('kind,ref,created_at').eq('user_id',u.id).order('created_at',{ascending:false}).limit(80).then(r=>r,e=>({data:[]}))
  ]);
  State.student.profile = (p.data&&p.data[0])||null;
  State.student.activity = ac.data||[];
  if(!State.student.profile){
    const row={ user_id:u.id, name:u.name||'', email:u.email||'', updated_at:new Date().toISOString() };
    try{ const r=await sb.from('student_profiles').upsert(row); if(!r.error) State.student.profile=row; }catch(e){}
  }
  State.student.shortlist = (sl.data||[]).map(x=>x.college_id);
  State.student.attempts = at.data||[];
  State.student.enquiries = en.data||[];
}
function isSaved(id){ return State.student.shortlist.includes(id); }
function saveBtn(id){ const on=isSaved(id); return `<button type="button" class="sv-btn ${on?'on':''}" onclick="toggleSave('${esc(id)}')" aria-pressed="${on}">${on?'♥ In my shortlist':'♡ Add to shortlist'}</button>`; }
async function toggleSave(id){
  if(!State.student.user){
    let l=[]; try{ l=JSON.parse(localStorage.getItem('ex_short')||'[]'); }catch(e){}
    const had=l.includes(id); l = had? l.filter(x=>x!==id) : [id].concat(l);
    try{ localStorage.setItem('ex_short', JSON.stringify(l)); }catch(e){}
    State.student.shortlist=l; showToast(had?'Removed from shortlist':'Added to shortlist'); render(); return;
  }
  const on=isSaved(id);
  try{
    if(on){ const {error}=await sb.from('student_shortlist').delete().eq('college_id',id).eq('user_id',State.student.user.id); if(error) throw error; State.student.shortlist=State.student.shortlist.filter(x=>x!==id); showToast('Removed from shortlist'); }
    else { const {error}=await sb.from('student_shortlist').insert([{college_id:id,user_id:State.student.user.id}]); if(error) throw error; State.student.shortlist.unshift(id); showToast('Added to your shortlist'); }
  }catch(e){ showToast('Could not save. Please try again.'); return; }
  const y=window.scrollY; render(); window.scrollTo(0,y);
}
function stuTab(t){ State.student.tab=t; State.student.editing=false; render(); window.scrollTo(0,0); }
function stuEdit(){ State.student.editing=true; render(); }
async function stuSaveProfile(e){
  e.preventDefault(); const f=e.target, u=State.student.user; if(!u) return false;
  const name=f.sname.value.trim(), phone=f.sphone.value.trim();
  if(!name){ showToast('Please enter your name'); return false; }
  if(phone && !validMobile(phone)){ showToast('Enter a valid 10-digit mobile number'); return false; }
  const row={ user_id:u.id, name, email:u.email, phone, class_level:f.sclass.value, pathway:f.spath.value||null, course:f.scourse.value, budget:+f.sbudget.value||0, city:f.scity.value.trim(), updated_at:new Date().toISOString() };
  State.student.saving=true;
  try{ const {error}=await sb.from('student_profiles').upsert(row); if(error) throw error; State.student.profile=row; State.student.editing=false; showToast('Saved'); }
  catch(err){ showToast('Could not save. Please try again.'); }
  State.student.saving=false; render(); window.scrollTo(0,0); return false;
}
function stuGoalColleges(){
  const pr=State.student.profile; if(!pr) return [];
  const path = pr.pathway==='cuet' ? 'all' : (pr.pathway||'all');
  let list = pr.pathway==='cuet' ? publishedColleges().filter(c=>c.cuetAccepted) : finderMatches({path, course:pr.course||'', budget:pr.budget||0, city:pr.city||''});
  if(!list.length && pr.pathway!=='cuet') list = finderMatches({path, course:pr.course||'', budget:0, city:''});
  return list.slice(0,6);
}
function stuForm(){
  const pr=State.student.profile||{}, u=State.student.user;
  const cs=(State.catalog||[]).slice().sort((a,b)=>a.name.localeCompare(b.name));
  const classes=['Class 10','Class 11','Class 12','12th pass','Graduate','Working professional'];
  return `<form class="stu-card stu-form" onsubmit="return stuSaveProfile(event)">
    <h2>${State.student.profile?'Edit your goal':'Tell us about your goal'}</h2>
    <p class="stu-sub">We use this to show matching colleges. You can change it any time.</p>
    <div class="stu-grid">
      <label>Your name<input name="sname" value="${esc(pr.name||u.name||'')}" required></label>
      <label>Mobile number<input name="sphone" inputmode="numeric" maxlength="10" value="${esc(pr.phone||'')}" placeholder="10-digit mobile"></label>
      <label>Current class<select name="sclass"><option value="">Select</option>${classes.map(c=>`<option ${pr.class_level===c?'selected':''}>${c}</option>`).join('')}</select></label>
      <label>Where do you want to study?<select name="spath"><option value="">Select</option>${[['india','Colleges in India'],['online','Online degree'],['abroad','Study abroad'],['cuet','CUET']].map(([k,l])=>`<option value="${k}" ${pr.pathway===k?'selected':''}>${l}</option>`).join('')}</select></label>
      <label>Course<select name="scourse"><option value="">Not sure yet</option>${cs.map(c=>`<option value="${esc(c.id)}" ${pr.course===c.id?'selected':''}>${esc(c.name)}</option>`).join('')}</select></label>
      <label>Yearly fee budget<select name="sbudget">${FD_BUDGETS.map(([v,l])=>`<option value="${v}" ${(pr.budget||0)===v?'selected':''}>${l}</option>`).join('')}</select></label>
      <label class="stu-wide">Preferred city<input name="scity" value="${esc(pr.city||'')}" placeholder="e.g. Delhi, Pune (optional)"></label>
    </div>
    <div class="stu-actions"><button class="btn btn-primary" type="submit">Save</button><button class="btn btn-outline" type="button" onclick="State.student.editing=false;State.student.skip=true;render()">Skip for now</button></div>
  </form>`;
}
function stuColCard(c,extra){
  const fee=minFee(c);
  return `<div class="stu-col"><a href="/college/${esc(c.id)}"><b>${esc(c.name)}</b><small>📍 ${esc([c.city,c.abroad?(c.country||c.state):c.state].filter(Boolean).join(', '))}${c.rating>0?` · ★ ${c.rating}`:''}</small><small>Fees from ${fee!=null&&isFinite(fee)?esc(fmtFeeLacs(fee)):'Ask counsellor'}</small></a><div class="stu-col-a">${extra||''}<button type="button" class="btn btn-outline btn-sm" onclick="openEnquiry('${esc(c.id)}',null)">Enquire</button></div></div>`;
}
function pageStudent(){
  const S=State.student, u=S.user;
  if(!u){
    return `<section class="section stu"><div class="container"><div class="stu-login">
      <h1>Student panel</h1>
      <p>One login for everything you do on Exampoll.</p>
      <ul><li>Shortlist colleges and compare them later</li><li>See colleges and searches you looked at</li><li>Join free 1:1 counselling and track it</li><li>Keep every CUET mock test score</li></ul>
      <p><strong>Student login is coming soon.</strong> You can still browse colleges, take CUET mock tests and get free counselling.</p><a class="btn btn-primary" href="/colleges" data-nav>Browse colleges</a>
    </div></div></section>`;
  }
  if(S.editing || (S.profile && !S.profile.pathway && !S.profile.class_level && !S.skip) ){
    return `<section class="section stu"><div class="container"><div class="stu-head"><div><h1>Welcome${(u.name||'')?', '+esc(u.name.split(' ')[0]):''}</h1><p class="stu-sub">One quick step before your panel opens.</p></div></div>${stuForm()}</div></section>`;
  }
  const pr=S.profile||{}, tabs=[['overview','Overview'],['shortlist',`Shortlist (${S.shortlist.length})`],['recent','Recently viewed'],['tests',`CUET tests (${S.attempts.length})`],['enq',`Counselling (${S.enquiries.length})`]];
  const pl={india:'Colleges in India',online:'Online degree',abroad:'Study abroad',cuet:'CUET'}[pr.pathway]||'Not chosen';
  let body='';
  if(S.tab==='overview'){
    const rec=stuGoalColleges();
    body=`<div class="stu-join"><div><h3>Join free 1:1 counselling</h3><p>A counsellor calls you back with the right options. No pressure, no commission.</p></div><button class="btn btn-lg" type="button" onclick="openEnquiry(null,null)">Join counselling</button></div>
    <div class="stu-card stu-goal"><div><span class="stu-k">Your goal</span><h3>${esc(pl)}${pr.course?' · '+esc(courseName(pr.course)):''}</h3><p>${[pr.class_level,pr.budget?('Budget '+(FD_BUDGETS.find(b=>b[0]===pr.budget)||[0,'']) [1]):'',pr.city].filter(Boolean).map(esc).join(' · ')||'Add your class, budget and city for better matches.'}</p></div><button class="btn btn-outline btn-sm" type="button" onclick="stuEdit()">Edit goal</button></div>
    <div class="stu-quick"><a class="stu-q" href="/cuet" data-native><b>🧪 CUET mock test</b><span>Practice and save your score</span></a><button class="stu-q" type="button" onclick="openQuiz()"><b>🎯 Exampoll AI quiz</b><span>Find your fit in a minute</span></button><a class="stu-q" href="/colleges" data-nav><b>🏫 Browse colleges</b><span>Compare and shortlist</span></a></div>
    <h3 class="stu-h">Colleges for your goal</h3>
    ${rec.length?`<div class="stu-cols">${rec.map(c=>stuColCard(c,`<button type="button" class="btn btn-outline btn-sm" onclick="toggleSave('${esc(c.id)}')">${isSaved(c.id)?'♥ Saved':'♡ Save'}</button>`)).join('')}</div>`:`<div class="stu-empty">No exact match yet. A counsellor can find options for you.<br><button class="btn btn-primary" type="button" onclick="openEnquiry(null,null)">Talk to a counsellor</button></div>`}`;
  } else if(S.tab==='shortlist'){
    const list=S.shortlist.map(id=>collegeById(id)).filter(c=>c&&c.published);
    body=list.length?`<div class="stu-cols">${list.map(c=>stuColCard(c,`<button type="button" class="btn btn-outline btn-sm" onclick="toggleCompare('${esc(c.id)}')">${State.compareIds.includes(c.id)?'✓ In compare':'+ Compare'}</button><button type="button" class="btn btn-outline btn-sm" onclick="toggleSave('${esc(c.id)}')">Remove</button>`)).join('')}</div>`:`<div class="stu-empty">You have not saved any college yet. Tap the heart on any college to add it here.<br><a class="btn btn-primary" href="/colleges">Browse colleges</a></div>`;
  } else if(S.tab==='recent'){
    const seen=[]; S.activity.filter(a=>a.kind==='view').forEach(a=>{ if(!seen.includes(a.ref)) seen.push(a.ref); });
    const list=seen.map(id=>collegeById(id)).filter(c=>c&&c.published).slice(0,12);
    const qs=[]; S.activity.filter(a=>a.kind==='search').forEach(a=>{ if(!qs.includes(a.ref)) qs.push(a.ref); });
    body=(qs.length?`<h3 class="stu-h">Your searches</h3><div class="stu-chips">${qs.slice(0,8).map(q=>`<button type="button" onclick="State.listingFilters.q=this.dataset.q;go('/colleges')" data-q="${esc(q)}">🔍 ${esc(q)}</button>`).join('')}</div>`:'')+
      `<h3 class="stu-h">Colleges you viewed</h3>`+(list.length?`<div class="stu-cols">${list.map(c=>stuColCard(c,`<button type="button" class="btn btn-outline btn-sm" onclick="toggleSave('${esc(c.id)}')">${isSaved(c.id)?'♥ In shortlist':'♡ Add to shortlist'}</button>`)).join('')}</div>`:`<div class="stu-empty">Colleges you open will show up here.<br><a class="btn btn-primary" href="/colleges">Browse colleges</a></div>`);
  } else if(S.tab==='tests'){
    body=S.attempts.length?`<div class="stu-card"><table class="stu-t"><thead><tr><th>Date</th><th>Subject</th><th>Score</th><th>Right / Wrong</th></tr></thead><tbody>${S.attempts.map(a=>`<tr><td>${new Date(a.created_at).toLocaleDateString('en-IN')}</td><td><b>${esc(a.subject)}</b><br><small>${esc(a.stream)}</small></td><td>${a.score} <small>(${Math.round(a.score_pct)}%)</small></td><td>${a.correct} / ${a.wrong} <small>of ${a.total}</small></td></tr>`).join('')}</tbody></table></div><p class="stu-sub" style="margin-top:12px">Tests are saved when you are logged in.</p>`:`<div class="stu-empty">No CUET test yet. Tests you take while logged in are saved here.<br><a class="btn btn-primary" href="/cuet" data-native>Take a mock test</a></div>`;
  } else {
    body=S.enquiries.length?`<div class="stu-card"><table class="stu-t"><thead><tr><th>Date</th><th>About</th><th>Status</th></tr></thead><tbody>${S.enquiries.map(e=>`<tr><td>${new Date(e.created_at).toLocaleDateString('en-IN')}</td><td>${esc(e.college||e.course||'General counselling')}</td><td><span class="badge ${esc(e.status||'New')}">${esc(e.status||'New')}</span></td></tr>`).join('')}</tbody></table></div><p class="stu-sub" style="margin-top:12px">Counselling requests sent while you are logged in appear here.</p>`:`<div class="stu-empty">No enquiry yet.<br><button class="btn btn-primary" type="button" onclick="openEnquiry(null,null)">Talk to a counsellor</button></div>`;
  }
  return `<section class="section stu"><div class="container">
    <div class="stu-head"><div class="stu-who">${u.avatar?`<img src="${esc(u.avatar)}" alt="" referrerpolicy="no-referrer">`:`<span class="stu-av">${stuInitial()}</span>`}<div><h1>Hi, ${esc((pr.name||u.name||'student').split(' ')[0])}</h1><p class="stu-sub">${esc(u.email)}</p></div></div><button class="btn btn-outline btn-sm" type="button" onclick="studentLogout()">Log out</button></div>
    <div class="stu-tabs" role="tablist">${tabs.map(([k,l])=>`<button type="button" role="tab" aria-selected="${S.tab===k}" class="${S.tab===k?'on':''}" onclick="stuTab('${k}')">${l}</button>`).join('')}</div>
    ${body}
  </div></section>`;
}
/* admin: students */
State.adminStudents = State.adminStudents || { rows:[], saved:{}, filter:'', loaded:false };
async function adminStudentsLoad(){
  try{
    const [p,s]=await Promise.all([ sb.from('student_profiles').select('*').order('created_at',{ascending:false}), sb.from('student_shortlist').select('user_id') ]);
    State.adminStudents.rows=p.data||[]; const m={}; (s.data||[]).forEach(x=>m[x.user_id]=(m[x.user_id]||0)+1); State.adminStudents.saved=m; State.adminStudents.loaded=true;
  }catch(e){ State.adminStudents.loaded=true; }
  if(State.adminSection==='students') render();
}
function adminStudents(){
  const A=State.adminStudents, rows=A.rows.filter(r=>!A.filter||r.pathway===A.filter);
  const cnt=k=>A.rows.filter(r=>r.pathway===k).length;
  const pl={india:'India',online:'Online',abroad:'Abroad',cuet:'CUET'};
  return `<div class="admin-topbar"><h2>Students</h2></div>
  <div class="kpi-row"><div class="kpi"><div class="lbl">Total</div><div class="val">${A.rows.length}</div></div><div class="kpi"><div class="lbl">India</div><div class="val">${cnt('india')}</div></div><div class="kpi"><div class="lbl">Online</div><div class="val">${cnt('online')}</div></div><div class="kpi"><div class="lbl">Abroad / CUET</div><div class="val">${cnt('abroad')} / ${cnt('cuet')}</div></div></div>
  <div style="margin:0 0 12px"><select onchange="State.adminStudents.filter=this.value;render()" style="padding:10px 12px;border-radius:10px;border:1.5px solid var(--border,#ddd)"><option value="">All pathways</option>${Object.entries(pl).map(([k,l])=>`<option value="${k}" ${A.filter===k?'selected':''}>${l}</option>`).join('')}</select></div>
  <div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Student</th><th>Goal</th><th>Class</th><th>Budget / City</th><th>Saved</th><th>Joined</th></tr></thead><tbody>
  ${rows.map(r=>`<tr><td><strong>${esc(r.name||'')}</strong><br><span style="color:var(--slate-light);font-size:12px;">${esc(r.email||'')}${r.phone?' · '+esc(r.phone):''}</span></td><td>${esc(pl[r.pathway]||'—')}${r.course?'<br><span style="font-size:12px;color:var(--slate-light)">'+esc(courseName(r.course))+'</span>':''}</td><td>${esc(r.class_level||'—')}</td><td>${r.budget?esc((FD_BUDGETS.find(b=>b[0]===r.budget)||[0,''])[1]):'—'}${r.city?'<br><span style="font-size:12px;color:var(--slate-light)">'+esc(r.city)+'</span>':''}</td><td>${A.saved[r.user_id]||0}</td><td>${new Date(r.created_at).toLocaleDateString('en-IN')}</td></tr>`).join('')||`<tr><td colspan="6" style="text-align:center;padding:30px;color:var(--slate-light);">${A.loaded?'No students yet':'Loading…'}</td></tr>`}
  </tbody></table></div>`;
}


async function logActivity(kind,ref){
  const u=State.student&&State.student.user; if(!u||!ref) return;
  const last=(State.student.activity||[])[0]; if(last&&last.kind===kind&&last.ref===ref) return;
  State.student.activity.unshift({kind,ref,created_at:new Date().toISOString()});
  try{ await sb.from('student_activity').insert([{kind,ref,user_id:u.id}]); }catch(e){}
}

State.finder = State.finder || { path:'all', course:'', budget:0, city:'' };
const FD_BUDGETS = [[0,'Any budget'],[100000,'Up to 1 Lac'],[200000,'Up to 2 Lacs'],[300000,'Up to 3 Lacs'],[500000,'Up to 5 Lacs'],[1000000,'Up to 10 Lacs']];
function finderBase(path){
  return path==='online' ? onlineDegreeColleges() : path==='abroad' ? abroadColleges() : path==='india' ? publishedColleges().filter(c=>!c.abroad) : publishedColleges();
}
function finderMatches(f){
  let list = finderBase(f.path);
  if(f.course) list = list.filter(c=>c.courses.some(x=>x.courseId===f.course));
  if(f.city) list = list.filter(c=>c.city===f.city);
  if(f.budget) list = list.filter(c=>{ const fees = c.courses.filter(x=>!f.course||x.courseId===f.course).map(x=>x.fee).filter(v=>v>0); return fees.length && Math.min(...fees) <= f.budget; });
  return list.slice().sort((a,b)=>(b.rating||0)-(a.rating||0)||String(a.name).localeCompare(String(b.name)));
}


function hdrMegaHTML(){
  const cat=(State.catalog||[]);
  const groups={}; cat.forEach(c=>{ (groups[c.level||'Courses']=groups[c.level||'Courses']||[]).push(c); });
  const order=['UG','PG','Certificate'];
  const keys=Object.keys(groups).sort((x,y)=>(order.indexOf(x)<0?9:order.indexOf(x))-(order.indexOf(y)<0?9:order.indexOf(y)));
  const label=k=>({UG:'Undergraduate courses',PG:'Postgraduate courses',Certificate:'Certificate courses'}[k]||k);
  return `<div class="mega" id="hdr-mega" hidden>
    <div class="mega-in container">
      <div class="mega-side">
        <a href="/colleges" data-nav>All colleges</a><a href="/online-degrees" data-nav>Online degrees</a><a href="/study-abroad" data-nav>Study abroad</a><a href="/cuet" data-native>CUET 2027 Roadmap</a><a href="/exams" data-native>Entrance exams</a><a href="/certificates" data-nav>Industry certificates</a><a href="/career-counselling" data-nav>Career counselling</a><a href="/education-loan" data-nav>Education loan</a>
      </div>
      <div class="mega-main">
        <form class="mega-search" onsubmit="return hdrMegaGo(event)">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6A14C4" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>
          <label for="mega-q" class="hv-sr">Search courses or colleges</label>
          <input id="mega-q" type="text" placeholder="Search a course or college" autocomplete="off" oninput="hdrMegaFilter(this.value)"/>
          <button type="submit">Search colleges</button>
        </form>
        <div class="mega-scroll">
          ${keys.map(k=>`<div class="mega-grp"><h4>${esc(label(k))}</h4><div class="mega-list">${groups[k].map(c=>{ const n=collegesForCourse(c.id).length; return `<a href="/courses/${esc(c.id)}" data-nav data-n="${esc(c.name.toLowerCase())}"><b>${esc(c.name)}</b><small>${n} college${n===1?'':'s'}</small></a>`; }).join('')}</div></div>`).join('')||'<p class="mega-empty">Courses will appear here soon.</p>'}
          <p class="mega-none" hidden>No course found. Press Enter to search colleges.</p>
          <a class="mega-all" href="/courses" data-nav>View all courses</a>
        </div>
      </div>
    </div>
  </div>`;
}
function hdrMega(force){
  const m=document.getElementById('hdr-mega'), b=document.getElementById('hdr-explore'); if(!m) return;
  const open = force===undefined ? m.hidden : force;
  m.hidden=!open; if(b) b.setAttribute('aria-expanded',String(open));
  document.body.classList.toggle('mega-open',open);
  if(open){ const i=document.getElementById('mega-q'); if(i && window.innerWidth>920) i.focus(); }
}
function hdrMegaFilter(v){
  v=v.trim().toLowerCase(); let any=false;
  document.querySelectorAll('#hdr-mega .mega-list a').forEach(a=>{ const ok=!v||a.dataset.n.includes(v); a.style.display=ok?'':'none'; if(ok) any=true; });
  document.querySelectorAll('#hdr-mega .mega-grp').forEach(g=>{ g.style.display=[...g.querySelectorAll('a')].some(a=>a.style.display!=='none')?'':'none'; });
  const n=document.querySelector('#hdr-mega .mega-none'); if(n) n.hidden=any||!v;
}
function hdrMegaGo(e){
  e.preventDefault(); const v=document.getElementById('mega-q').value.trim();
  State.listingFilters.q=v; if(v) logActivity('search',v); hdrMega(false); go('/colleges'); return false;
}
document.addEventListener('click',function(e){ const m=document.getElementById('hdr-mega'); if(!m||m.hidden) return; if(e.target.closest('#hdr-mega,#hdr-explore')){ if(e.target.closest('#hdr-mega a')) hdrMega(false); return; } hdrMega(false); });
document.addEventListener('keydown',function(e){ if(e.key==='Escape') hdrMega(false); });

/* ================= CUET PAGE CONFIG ================= */
const CUET_DEFAULTS = {
  live:false, year:'2027', homeTag:'Exampoll CUET Guide',
  homePoints:['Best Colleges','Mock Test','Free Material','Free Counselling'],
  faq:[
    { q:'What is CUET UG?', a:'The Common University Entrance Test (UG) is a national entrance exam conducted by the National Testing Agency (NTA). Participating universities may use its scores for undergraduate admission.' },
    { q:'Do all colleges and courses accept CUET scores?', a:"No. Only participating institutions use CUET, and eligibility, subjects and score rules can differ by college and course. Check each college's official page." },
    { q:'Who can apply to colleges after CUET?', a:'Eligibility depends on the college and course, such as Class 12 subjects and marks. Read the official admission notice before you apply.' },
    { q:'Where can I find official CUET dates and syllabus?', a:'On the official CUET website at cuet.nta.nic.in and on nta.ac.in. Exampoll does not set or change official dates.' },
    { q:'What does Exampoll guidance include?', a:'We help you compare courses and colleges and understand admission steps. Guidance supports your decision. We do not guarantee admission.' }
  ],
  testimonials:{ verified:false, items:[] }, materials:[]
};
function cuetCfg(){ return State.cuetConfig || CUET_DEFAULTS; }
function cuetCardHTML(){
  const c = cuetCfg();
  const pts = (c.homePoints && c.homePoints.length) ? c.homePoints : CUET_DEFAULTS.homePoints;
  return `
  <section class="section" style="padding-top:0;padding-bottom:8px;" id="sec-cuet">
    <div class="container">
      <a class="cuet-card" href="/cuet" data-native aria-label="Explore CUET ${esc(c.year || CUET_DEFAULTS.year)}">
        <span class="cc-tag">${esc(c.homeTag || CUET_DEFAULTS.homeTag)}</span>
        <span class="cc-year">CUET ${esc(c.year || CUET_DEFAULTS.year)}</span>
        <ul class="cc-list">${pts.map(p => `<li><span aria-hidden="true">✓</span>${esc(p)}</li>`).join('')}</ul>
        <div class="cc-actions">
          <span class="cc-btn">Explore CUET →</span>
        </div>
      </a>
    </div>
  </section>`;
}

/* ================= HEADER / FOOTER ================= */
function header(){
  return `
  <header class="site-header">
    <div class="container header-row">
      <a href="/" class="brand"><img src="${LOGO_FULL}" alt="Exampoll — Find the Right College. Shape Your Future."/></a>
      <nav class="nav">
        <a href="/" data-nav>Home</a>
        <a href="/colleges" data-nav>Colleges</a>
        <a href="/online-degrees" data-nav>Online Degrees</a>
        <a href="/study-abroad" data-nav>Study Abroad</a>
        <a href="/cuet" data-native>CUET 2027 Roadmap</a>
        <a href="/education-loan" data-nav class="nav-x">Edu Loan</a>
      </nav>
      <div class="header-cta">
        <button type="button" class="hdr-explore" id="hdr-explore" aria-haspopup="true" aria-expanded="false" onclick="hdrMega()"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h10"/></svg><span>Courses</span></button>
        ${String(State.route||'').startsWith('/admin')?'':studentChip()}
        <button class="btn btn-primary btn-sm" onclick="openEnquiry(null,null)"><span class="cs-f">Free </span>Counselling</button>
        <button class="hamburger" onclick="toggleDrawer(true)" aria-label="Open menu">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#14123B" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>
      </div>
    </div>
    ${hdrMegaHTML()}
  </header>`;
}
function mobileDrawer(){
  return `<div class="drawer ${State.mobileNavOpen?'open':''}" onclick="if(event.target===this) toggleDrawer(false)">
    <div class="drawer-panel">
      <div style="display:flex;justify-content:flex-end;"><button class="modal-close" onclick="toggleDrawer(false)">✕</button></div>
      <a href="/">Home</a><a href="/colleges">Colleges</a>
      <a href="/online-degrees">Online Degrees</a><a href="/certificates">Industry Certificates</a><a href="/career-counselling">Career Counselling</a>
      <a href="/study-abroad">Study Abroad</a>
      <a href="/cuet" data-native>CUET 2027 Roadmap</a>
      <a href="/exams" data-native>Entrance Exams</a>
      <a href="/education-loan">Education Loan</a>
      <a href="/faqs">FAQs</a>
      <button class="btn btn-primary btn-block" style="margin-top:18px;" onclick="toggleDrawer(false);openEnquiry(null,null)">Need Help? Free Counselling</button>
    </div>
  </div>`;
}
function toggleDrawer(open){ State.mobileNavOpen = open; render(); }

function footer(){
  return `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <img src="${LOGO_FULL}" alt="Exampoll" style="height:64px;width:auto;filter:brightness(0) invert(1);opacity:.92;margin-bottom:14px;"/>
          <p style="max-width:280px;color:#ABA9C6;font-size:13.5px;">College discovery and admission counselling platform — explore colleges, compare courses and fees, and connect with a counsellor.</p>
        </div>
        <div><h5>Explore</h5><a href="/colleges">Colleges</a><a href="/courses">Courses</a><a href="/online-degrees">Online Degrees</a><a href="/certificates">Industry Certificates</a><a href="/career-counselling">Career Counselling</a><a href="/study-abroad">Study Abroad</a><a href="/blogs">Blogs</a><a href="/education-loan">Education Loan</a><a href="/cuet" data-native>CUET 2027</a></div>
        <div><h5>Company</h5><a href="/about">About Us</a><a href="/our-promise">Our Promise</a><a href="/faqs">FAQs</a><a href="/contact">Contact</a></div>
        <div><h5>Contact Us</h5><a href="mailto:ask@exampoll.online">✉️ ask@exampoll.online</a><a href="mailto:ashish@exampoll.co">✉️ ashish@exampoll.co</a><span style="color:#ABA9C6;font-size:13.5px;">📍 Udhyog Vihar Phase 5, Gurugram, Haryana</span></div>
        <div><h5>Legal</h5><a href="/privacy">Privacy Policy</a><a href="/terms">Terms &amp; Conditions</a></div>
      </div>
      <div class="foot-exams"><b>Entrance exams:</b> <a href="/exams" data-native>All exams</a><a href="/exams/neet-pg" data-native>NEET PG</a><a href="/exams/neet-ug" data-native>NEET UG</a><a href="/exams/jee-main" data-native>JEE Main</a><a href="/exams/cat" data-native>CAT</a><a href="/exams/clat" data-native>CLAT</a><a href="/exams/ipmat" data-native>IPMAT</a></div>

      <div class="footer-bottom">
        <span>© 2026 Exampoll. All Rights Reserved.</span>
        <span>Exampoll helps students discover colleges — it is not affiliated with or owned by the listed institutions.</span>
      </div>
    </div>
    <button class="confused-fab" onclick="openQuiz()" aria-label="Exampoll AI — find matching colleges" title="Exampoll AI — find matching colleges">
      <span class="ic">✨</span><span class="lbl">Exampoll AI</span>
    </button>
  </footer>`;
}

/* ================= HOME ================= */
const HOME_FAQ = [
  {q:'How does Exampoll help me choose a college?', a:'Exampoll lets you compare colleges by course, city, fees and rating in one place. You can shortlist colleges, then ask a counsellor for free admission guidance. We do not guarantee admission.'},
  {q:'Is Exampoll free for students?', a:'Searching and comparing colleges and talking to a counsellor on Exampoll is free for students. Check each college’s official website for its own fees and admission rules.'},
  {q:'Can I find online degrees on Exampoll?', a:'Yes. The Online Degrees section lists UG, PG and MBA programmes you can study from home. Always check that a programme is recognised before you enrol.'},
  {q:'Does Exampoll help with CUET 2027?', a:'Yes. The CUET section has a syllabus guide, mock tests, previous year papers and a list of colleges that accept CUET scores. Official dates and rules are on cuet.nta.nic.in.'},
  {q:'Can I get help to study abroad?', a:'Yes. You can explore universities in different countries, see course and fee details, and get student-visa guidance from our counsellors.'},
  {q:'I am in Class 9 or 10. Can Exampoll still help?', a:'Yes. Career counselling is open to students from Class 9 to MBA, so you can understand your options early and choose a stream with more clarity.'}
];
function homeJsonLd(){
  return { '@context':'https://schema.org', '@type':'FAQPage', mainEntity: HOME_FAQ.map(f=>({ '@type':'Question', name:f.q, acceptedAnswer:{ '@type':'Answer', text:f.a } })) };
}

/* ===== Home: Path Finder (matches real listings by rules; no external AI call) ===== */
const HF_STAGES=[['c9','Class 9 to 10'],['c11','Class 11 to 12'],['grad','Graduation'],['pg','MBA and PG']];
const HF_TOPICS=[['any','Not sure yet'],['tech','Technology'],['business','Business'],['commerce','Commerce'],['arts','Arts and Media']];
const HF_MODES=[['campus','On campus'],['online','Online'],['abroad','Abroad']];
const HF_BUDGET=[['any','Any budget'],['u3','Up to 3 Lacs'],['3-8','3 to 8 Lacs'],['8p','8 Lacs and above']];
const HF_RX={ tech:/tech|engineer|comput|\bcs\b|bca|mca|data|\bit\b|software|ai\b/i, business:/bba|mba|manage|business|hospitality|marketing/i, commerce:/com|econ|account|financ|bank/i, arts:/\bba\b|\bma\b|arts|journal|media|jmc|psych|english|design|humanit|law/i };
function hfState(){ return State.hf = State.hf || {stage:'',topic:'any',mode:'campus',budget:'any'}; }
function hfSet(k,v){ hfState()[k]=v; hfPaint(); }
function hfMatches(){
  const h=hfState(); if(!h.stage||h.stage==='c9') return {list:[],total:0};
  const lvl = h.stage==='c11'?'UG':'PG';
  const cat = Object.fromEntries((State.catalog||[]).map(c=>[c.id,c]));
  const out=[];
  publishedColleges().forEach(col=>{
    if(h.mode==='abroad' ? !col.abroad : col.abroad) return;
    const ok = col.courses.filter(x=>{
      const c=cat[x.courseId]; if(!c) return false;
      if(!String(c.level||'').toUpperCase().startsWith(lvl)) return false;
      if(h.topic!=='any' && !HF_RX[h.topic].test(c.name)) return false;
      const online=/online/i.test(x.mode||'');
      if(h.mode==='online' && !online) return false;
      if(h.mode==='campus' && online) return false;
      const f=Number(x.fee); if(h.budget!=='any'){ if(!f) return false; if(h.budget==='u3'&&f>300000) return false; if(h.budget==='3-8'&&(f<300000||f>800000)) return false; if(h.budget==='8p'&&f<800000) return false; }
      return true;
    }).sort((p,q)=>(Number(p.fee)||9e12)-(Number(q.fee)||9e12));
    if(ok.length) out.push({col, x:ok[0], c:cat[ok[0].courseId], n:ok.length});
  });
  out.sort((p,q)=>(q.col.rating||0)-(p.col.rating||0));
  return {list:out.slice(0,3), total:out.length};
}
function hvCourseIcon(name){
  const p=d=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  if(HF_RX.tech.test(name)) return p('M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16');
  if(HF_RX.business.test(name)) return p('M4 20V10M10 20V4M16 20v-8M22 20H2');
  if(HF_RX.commerce.test(name)) return p('M12 3v18M17 7H9.5a3 3 0 000 6h5a3 3 0 010 6H7');
  if(HF_RX.arts.test(name)) return p('M4 5h16v11H9l-5 4z');
  return p('M3 10l9-5 9 5-9 5-9-5zM7 12.5V17c0 1.5 2.2 3 5 3s5-1.5 5-3v-4.5');
}
function hvAbroad(country){
  document.querySelectorAll('.hv-ct').forEach(b=>b.classList.toggle('on', b.dataset.ct===country));
  const r=document.getElementById('hv-abroad'); if(r){ r.innerHTML=abroadColleges().filter(c=>(c.country||c.state)===country).map(collegeCard).join(''); r.scrollLeft=0; }
}
function hfPaint(){
  const h=hfState();
  document.querySelectorAll('.hf').forEach(f=>f.classList.toggle('started',!!h.stage));
  document.querySelectorAll('[data-hf]').forEach(b=>{ const [k,v]=b.dataset.hf.split(':'); b.classList.toggle('on', h[k]===v); });
  const el=document.getElementById('hf-out'); if(!el) return;
  const lbl=(arr,v)=>(arr.find(x=>x[0]===v)||[])[1]||'';
  if(!h.stage){ el.innerHTML=`<div class="hf-empty"><strong>Pick your class to start.</strong><span>Your matches appear here and update with every tap.</span></div>`; return; }
  if(h.stage==='c9'){ el.innerHTML=`<div class="hf-empty"><strong>Class 9 to 10: choose the stream first.</strong><span>The right stream makes every later choice easier. A counsellor can help you compare Science, Commerce and Arts for free.</span><button class="btn btn-primary" onclick="openPath('counselling','Class 9 to 10')">Talk to a counsellor</button></div>`; return; }
  const m=hfMatches();
  if(!m.total){ el.innerHTML=`<div class="hf-empty"><strong>No listed match for these choices yet.</strong><span>Try another topic or budget, or let a counsellor search beyond our listings.</span><button class="btn btn-primary" onclick="openPath('counselling','${esc(lbl(HF_STAGES,h.stage))}')">Ask a counsellor</button></div>`; return; }
  const tags=[lbl(HF_STAGES,h.stage), h.topic!=='any'?lbl(HF_TOPICS,h.topic):'', lbl(HF_MODES,h.mode), h.budget!=='any'?lbl(HF_BUDGET,h.budget):''].filter(Boolean).join(' · ');
  el.innerHTML=`<div class="hf-head"><strong>${m.total} option${m.total>1?'s':''} match you</strong><span>${esc(tags)}</span></div>
  <div class="hf-list">${m.list.map(r=>`<a class="hf-res" href="/college/${r.col.id}" data-nav><span class="hf-n"><strong>${esc(r.col.name)}</strong><small>${esc(r.col.city)} · ${esc(r.c.name)}</small></span><span class="hf-fee"><strong>${fmtFeeLacs(r.x.fee)}</strong><small>Total fees</small></span></a>`).join('')}</div>
  <div class="hf-act"><button class="btn btn-primary" onclick="openPath('apply','${esc(lbl(HF_STAGES,h.stage))}')">Get my free shortlist</button><a class="btn btn-outline" href="/colleges" data-nav>See all colleges</a></div>`;
}
function pageHome(){
  const base = publishedColleges().filter(c=>!c.abroad);
  let featured;
  if(State.homeSort==='nirf') featured = base.filter(c=>c.ranking).sort((a,b)=>(parseInt(a.ranking)||999)-(parseInt(b.ranking)||999)).slice(0,6);
  else if(State.homeSort==='fee') featured = [...base].sort((a,b)=>(minFee(a)||Infinity)-(minFee(b)||Infinity)).slice(0,6);
  else featured = [...base].sort((a,b)=>b.rating-a.rating).slice(0,6);
  const indiaCount = publishedColleges().filter(c=>!c.abroad).length;
  const abroadCount = abroadColleges().length;
  const abroadCountries = [...new Set(abroadColleges().map(c=>c.country||c.state).filter(Boolean))].sort();
  const onlineCount = publishedColleges().filter(c=>(c.courses||[]).some(cc=>cc.mode==='Online')).length;
  const cityMap = {}; publishedColleges().filter(c=>!c.abroad && c.city).forEach(c=>{ cityMap[c.city]=(cityMap[c.city]||0)+1; });
  const topCities = Object.entries(cityMap).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).slice(0,8);
  const quickCourses = State.catalog.filter(c=>c.level==='UG').slice(0,3).concat(State.catalog.filter(c=>c.level==='PG').slice(0,2));
  const stN = parseInt(String(State.settings.studentsGuided||'10,000+').replace(/[^0-9]/g,''),10)||0;
  const ICO = {
    users:'<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><circle cx="17.5" cy="9" r="2.6"/><path d="M17 14.2c2.7.1 4.5 1.9 4.5 4.8"/></svg>',
    cap:'<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 2 8l10 5 10-5-10-5Z"/><path d="M6 10.5V16c0 1.1 2.7 3 6 3s6-1.9 6-3v-5.5"/><path d="M22 8v6"/></svg>',
    globe:'<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.8 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.8-3.8-9S9.5 5.6 12 3Z"/></svg>',
    chat:'<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16a1 1 0 011 1v9a1 1 0 01-1 1H9l-4 4v-4H4a1 1 0 01-1-1V6a1 1 0 011-1z"/></svg>',
    check:'<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg>',
    route:'<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 000-6H9a3 3 0 010-6h6.5"/></svg>',
    free:'<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12v8H4v-8M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 110-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 100-5C13 2 12 7 12 7z"/></svg>'
  };

  return `
  <section class="home-hero">
    <div class="container">
      <span class="eyebrow"><span class="dot"></span>Your College Admission Partner</span>
      <h1>Your College Partner —<br/><span>Best Colleges. Best Courses.</span></h1>
      <p class="lead">We help you search, compare and shortlist colleges across India and abroad — fees, courses and locations, all in one place.</p>
      <form class="search-box" data-role="hero-search">
        <input type="text" placeholder="Search a course, college or city" aria-label="Search"/>
        <button class="btn btn-primary" type="submit">Search</button>
      </form>
      <div class="hero-cta"><button class="btn btn-primary" type="button" onclick="openEnquiry(null,null)">Get free counselling</button><a class="btn btn-ghost" href="/colleges" data-nav>Browse colleges</a></div>
      
            <div class="hp-quick" aria-label="Popular searches">
        <span>Popular:</span>
        ${quickCourses.slice(0,3).map(c=>`<a href="/courses/${c.id}" data-nav>${esc(c.name)}</a>`).join('')}
                <a href="/online-degrees" data-nav>Online degrees</a>
        <a href="/exams" data-native>Entrance exams</a>
        <button type="button" class="hp-find" onclick="openQuiz()">Find my college</button>
      </div>
    </div>
  </section>

  <section class="hp-s bg-w hp-strip" id="sec-trust" aria-label="Exampoll in numbers">
    <div class="container">
      <div class="why-stats">
        <div class="why-stat"><span class="ic">${ICO.users}</span><div><b${stN?` data-count="${stN}" data-suffix="+"`:''}>${esc(State.settings.studentsGuided||'10,000+')}</b><small>Students Guided</small></div></div>
        <div class="why-stat"><span class="ic">${ICO.cap}</span><div><b data-count="${State.colleges.length}" data-suffix="+">${State.colleges.length}+</b><small>Colleges &amp; Universities</small></div></div>
        ${abroadCountries.length?`<div class="why-stat"><span class="ic">${ICO.globe}</span><div><b data-count="${abroadCountries.length}" data-suffix="+">${abroadCountries.length}+</b><small>Study Destinations</small></div></div>`:''}
      </div>
    </div>
  </section>

  <section class="hp-s bg-a" id="sec-explore">
    <div class="container">
        <div class="cat-showcase-head">
          <span class="kicker">India &amp; Beyond</span>
          <h2>One platform, every pathway</h2>
          <p>Whether you're staying close to home, going fully online, or heading overseas — we've got verified options for you.</p>
        </div>
        <div class="pw-grid">
          <a class="pw-card" href="/colleges" data-nav>
            <span class="pw-ic"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6"/></svg></span>
            <h3>College in India</h3>
            <p>${indiaCount>=5?indiaCount+'+ colleges. ':''}Compare fees and courses side by side.</p>
            <ul><li>Fees and courses</li><li>Filter by city and budget</li><li>Compare and shortlist</li></ul>
            <span class="pw-go">Explore colleges</span>
          </a>
          <a class="pw-card" href="/online-degrees" data-nav>
            <span class="pw-ic"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg></span>
            <h3>Online Degrees</h3>
            <p>${onlineCount>=5?onlineCount+'+ colleges. ':''}Real fees and campus placements.</p>
            <ul><li>UGC-recognised programmes</li><li>Study from home</li><li>Fees side by side</li></ul>
            <span class="pw-go">Explore online degrees</span>
          </a>
          <a class="pw-card" href="/study-abroad" data-nav>
            <span class="pw-ic"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg></span>
            <h3>Study Abroad</h3>
            <p>We help you choose a university abroad and we run IELTS preparation to get you there.</p>
            <ul><li>Universities in UAE, Australia and Canada</li><li>IELTS course with Exampoll</li><li>Free counselling for abroad admission</li></ul>
            <span class="pw-go">Explore study abroad</span>
          </a>
          <a class="pw-card" href="/job-ready-programs" data-native>
            <span class="pw-ic"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 6l-6 6 6 6M16 6l6 6-6 6M14 4l-4 16"/></svg></span>
            <h3>Job Ready Skill Program</h3>
            <p>Practical skills to go with your degree.</p>
            <ul><li>AI and machine learning</li><li>Programming and Power BI</li><li>Digital marketing</li></ul>
            <span class="pw-go">See the program</span>
          </a>
        </div>
    </div>
  </section>

  ${cuetCardHTML()}

  <section class="hp-s" id="sec-exams">
    <div class="container">
      <div class="section-head"><div><span class="kicker">Entrance Exams</span><h2>Entrance exam guides</h2></div><a href="/exams" data-native class="link-arrow">All exams →</a></div>
      <div class="ix-exg"><a class="ix-exc" href="/exams/neet-pg" data-native><b>NEET PG 2027</b><span>MD, MS and PG Diploma</span><em>Pattern, private colleges, FAQs</em></a><a class="ix-exc" href="/exams/neet-ug" data-native><b>NEET UG 2027</b><span>MBBS, BDS and medical courses</span><em>Pattern, private colleges, FAQs</em></a><a class="ix-exc" href="/exams/jee-main" data-native><b>JEE Main 2027</b><span>B.Tech, B.Arch, B.Planning</span><em>Pattern, private colleges, FAQs</em></a><a class="ix-exc" href="/exams/cat" data-native><b>CAT 2027</b><span>MBA and PGP</span><em>Pattern, private colleges, FAQs</em></a><a class="ix-exc" href="/exams/clat" data-native><b>CLAT 2027</b><span>Law, NLUs</span><em>Pattern, private colleges, FAQs</em></a><a class="ix-exc" href="/exams/ipmat" data-native><b>IPMAT 2027</b><span>5-year integrated MBA</span><em>Pattern, private colleges, FAQs</em></a></div>
    </div>
  </section>

  

  <section class="hp-s bg-a" id="sec-colleges">
    <div class="container">
      <div class="section-head">
        <div><span class="kicker">Explore Colleges</span><h2>Popular colleges on Exampoll</h2></div>
        <a href="/colleges" class="link-arrow">View all colleges →</a>
      </div>
      <div class="sort-chips">
        <button class="sort-chip ${State.homeSort==='top'||!State.homeSort?'active':''}" onclick="setHomeSort('top')">⭐ Top Choice</button>
        <button class="sort-chip ${State.homeSort==='nirf'?'active':''}" onclick="setHomeSort('nirf')">✓ UGC Approved</button>
        <button class="sort-chip ${State.homeSort==='fee'?'active':''}" onclick="setHomeSort('fee')">💰 Fee: Low to High</button>
        <button class="sort-chip" disabled title="Coming soon">📍 Nearby</button>
      </div>
      <div class="grid-colleges">${featured.map(collegeCard).join('') || emptyState(State.homeSort==='nirf'?'No UGC-approved colleges flagged yet':'No colleges yet','Check back soon.')}</div>
    </div>
  </section>

  

  

  <section class="hp-s bg-w" id="sec-help">
    <div class="container">
      <div class="confused-hero">
        <div class="stat-orb">
          <svg viewBox="0 0 200 200" class="ring">
            <circle cx="100" cy="100" r="88" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="14"/>
            <circle cx="100" cy="100" r="88" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round"
              stroke-dasharray="552.9" stroke-dashoffset="${552.9 * (1 - 0.31)}" transform="rotate(-90 100 100)"/>
          </svg>
          <div class="stat-num"><span>Free</span><small>no-commission counselling</small></div>
        </div>

        <div class="confused-copy">
          <span class="kicker">You're not the only one</span>
          <h2>Not sure what to choose? <span class="hi">Talk to a counsellor.</span></h2>
          <p>Not sure which course or college is right for you? Talk to a real counsellor. It's free, and Exampoll does not take commission to rank colleges.</p>
          <div class="doubt-chips">
            <span class="dchip">🎯 Which course fits me?</span>
            <span class="dchip">🏫 Which college is worth it?</span>
            <span class="dchip">💰 Is the fee justified?</span>
          </div>
          <button class="btn btn-primary" onclick="openEnquiry(null,null)">Get Free Counselling →</button>
        </div>
      </div>
    </div>
  </section>

  ${applyJourney(true)}

  <section class="hp-s bg-a" id="sec-faq">
    <div class="container">
      <div class="section-head"><div><span class="kicker">FAQs</span><h2>Frequently Asked Questions</h2></div></div>
      <div class="faq-list">
        ${FAQ_LIST.map((f,i)=>`
        <details class="faq-item" ${i===0?'open':''}>
          <summary>${esc(f.q)}<span class="chev">⌄</span></summary>
          <p>${esc(f.a)}</p>
        </details>`).join('')}
      </div>
    </div>
  </section>`;
}


/* ================= One application journey (above footer) ================= */
const AJ_GOALS = [
  { k:'ug',     label:'UG after Class 12', stage:'Class 11 to 12' },
  { k:'pg',     label:'PG or MBA',         stage:'Graduation' },
  { k:'online', label:'Online degree',     stage:'' },
  { k:'abroad', label:'Study abroad',      stage:'' },
  { k:'cuet',   label:'CUET admission',    stage:'Class 11 to 12' }
];
const AJ_STEPS = [
  { t:'Choose your goal', d:'Pick what you want to study next.', i:'<circle cx="24" cy="24" r="14"/><circle cx="24" cy="24" r="7"/><circle cx="24" cy="24" r="1.6" fill="currentColor"/><path d="M24 24L38 10M33 9h6v6"/>' },
  { t:'Fill one application', d:'Your details and up to 5 colleges, once.', i:'<path d="M13 6h15l8 8v26a2 2 0 01-2 2H13a2 2 0 01-2-2V8a2 2 0 012-2z"/><path d="M28 6v8h8M17 24h14M17 31h14"/>' },
  { t:'We shortlist for you', d:'A counsellor matches fees, eligibility and city.', i:'<circle cx="21" cy="21" r="11"/><path d="M29 29l11 11"/><path d="M16 21l4 4 6-8"/>' },
  { t:'We help you apply', d:'Your application goes to the colleges you picked.', i:'<path d="M42 6L6 21l13 5 5 13z"/><path d="M19 26L42 6"/>' },
  { t:'Get fees and next steps', d:'Your counsellor calls with the fee quote.', i:'<path d="M14 8h20a4 4 0 014 4v14a4 4 0 01-4 4H24l-8 7v-7h-2a4 4 0 01-4-4V12a4 4 0 014-4z"/><path d="M19 15h10M19 20h10M21 15c4 0 6 2 6 5s-2 5-6 5h-2l8 7"/>' }
];
const AJ_COPY = {
  ug:     [['Pick your course','B.Tech, BBA, BCA, B.Com or any stream you like.'],['Fill one application','Your details and up to 5 colleges, once.'],['We shortlist for you','A counsellor matches fees, eligibility and city.'],['We help you apply','Your application goes to the colleges you picked.'],['Get fees and next steps','Your counsellor calls with the fee quote.']],
  pg:     [['Pick your PG course','MBA, MCA, M.Tech or another postgraduate course.'],['Fill one application','Your graduation details and up to 5 colleges.'],['We shortlist for you','A counsellor matches fees, eligibility and city.'],['We help you apply','Your application goes to the colleges you picked.'],['Get fees and next steps','Your counsellor calls with the fee quote.']],
  online: [['Pick an online degree','BBA, MBA, BCA and more, studied from anywhere.'],['Fill one application','Your details and up to 5 colleges, once.'],['We shortlist for you','Programmes matched to your budget and eligibility.'],['We help you apply','Your application goes to the colleges you picked.'],['Get fees and next steps','Your counsellor calls with the fee quote.']],
  abroad: [['Pick country and course','Choose where you want to study and what.'],['Fill one application','Your details and up to 5 universities, once.'],['We shortlist for you','Universities matched to your budget and eligibility.'],['We guide your application','Application help with visa guidance.'],['Get fees and next steps','Your counsellor calls with the fee details.']],
  cuet:   [['Pick your CUET subjects','Choose the subjects and course you are aiming for.'],['Fill one application','Your details and up to 5 colleges, once.'],['We shortlist for you','Colleges matched to your eligibility and city.'],['We help you apply','Your application goes to the colleges you picked.'],['Get fees and next steps','Your counsellor calls with the fee quote.']]
};
const AJ_COLORS = ['#FBBF24','#F9A8D4','#7DD3FC','#6EE7B7','#FDBA74'];
function ajSteps(g){
  const copy = AJ_COPY[g] || AJ_COPY.ug;
  return AJ_STEPS.map((s,i)=>{ const side = i%2===0?'l':'r'; return `<li class="aj-step ${side}" style="--y:${(i*2+1)*10}%"><span class="aj-node" style="background:${AJ_COLORS[i]}" aria-hidden="true"><svg viewBox="0 0 48 48" width="36" height="36" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${s.i}</svg></span><div class="aj-txt"><b>${copy[i][0]}</b><span>${copy[i][1]}</span></div></li>`; }).join('');
}
function applyJourney(force){
  const r=String(State.route||'/');
  if(!force && !['/colleges','/courses','/online-degrees','/study-abroad'].includes(r)) return '';
  const g = State.ajGoal || 'ug';
  const pts = ajSteps(g);
  return `<section class="aj" id="sec-apply" aria-labelledby="aj-h">
    <div class="container aj-in">
      <div class="aj-head">
        <h2 id="aj-h">Choose your goal. Apply once.</h2>
        <p>Fill one application and we help you apply to the colleges you pick, so you do not repeat the same form.</p>
        <div class="aj-goals" role="group" aria-label="Choose your goal">${AJ_GOALS.map(x=>`<button type="button" class="aj-goal${x.k===g?' on':''}" aria-pressed="${x.k===g}" data-k="${x.k}" onclick="ajPick('${x.k}')">${x.label}</button>`).join('')}</div>
      </div>
      <div class="aj-path">
        <svg class="aj-line" viewBox="0 0 100 500" preserveAspectRatio="none" aria-hidden="true"><path d="M25 50 C25 100 75 100 75 150 S25 200 25 250 S75 300 75 350 S25 400 25 450" fill="none" vector-effect="non-scaling-stroke"/></svg>
        <ol class="aj-steps">${pts}</ol>
      </div>
      <div class="aj-cta"><button type="button" class="aj-btn" onclick="ajStart()">Start my application</button><span>Free. A counsellor will call you.</span></div>
    </div>
  </section>`;
}
function ajPick(k){ State.ajGoal=k; const ol=document.querySelector('.aj-steps'); if(ol) ol.innerHTML=ajSteps(k); document.querySelectorAll('.aj-goal').forEach(b=>{ const on=b.dataset.k===k; b.classList.toggle('on',on); b.setAttribute('aria-pressed',on?'true':'false'); }); }
function ajStart(){ const g=AJ_GOALS.find(x=>x.k===(State.ajGoal||'ug'))||AJ_GOALS[0]; openPath('apply', g.stage, '', g.label); }

/* ================= Home: path modal ================= */
const PATH_CFG = {
  apply:{ title:'Apply once to many colleges', sub:'Fill this once. We shortlist colleges and help you apply.', btn:'Submit my application', tag:'One application' },
  certificate:{ title:'Industry certificate courses', sub:'Tell us what you want to learn. We will suggest job-focused courses.', btn:'Get suggestions', tag:'Industry certificate' },
  counselling:{ title:'Free career counselling', sub:'From Class 9 to MBA, tell us where you are.', btn:'Book free counselling', tag:'Career counselling' }
};
const PATH_STAGES = ['Class 9 to 10','Class 11 to 12','Graduation','MBA and PG'];
function openPath(kind, stage, topic, goal){ State.pathCtx = { kind, stage: stage||'', topic: topic||'', goal: goal||'', submitted:false, picked:[] }; renderPathModal(); }
function closePath(){ State.pathCtx = null; const r=document.getElementById('modal-root'); if(r) r.innerHTML=''; }
function pathPick(id){ const c=State.pathCtx; if(!c) return; const i=c.picked.indexOf(id); if(i>-1) c.picked.splice(i,1); else if(c.picked.length<5) c.picked.push(id); else showToast('You can pick up to 5 colleges'); document.querySelectorAll('.pm-chip').forEach(b=>b.classList.toggle('on', c.picked.includes(b.dataset.id))); }
function renderPathModal(){
  const root=document.getElementById('modal-root'); const c=State.pathCtx; if(!c){ root.innerHTML=''; return; }
  const cfg=PATH_CFG[c.kind];
  if(c.submitted){ root.innerHTML=`<div class="modal-overlay" onclick="if(event.target===this) closePath()"><div class="modal"><div class="modal-body success-panel"><div class="glyph">✓</div><h3>Thank you!</h3><p style="color:var(--slate);margin-top:8px;">A counsellor will call you soon on the number you gave.</p><button class="btn btn-primary btn-block" style="margin-top:20px;" onclick="closePath()">Close</button></div></div></div>`; return; }
  const cols = publishedColleges().slice(0,12);
  root.innerHTML=`<div class="modal-overlay" onclick="if(event.target===this) closePath()"><div class="modal">
    <div class="modal-head"><div><h3>${cfg.title}</h3><p>${cfg.sub}</p></div><button class="modal-close" onclick="closePath()" aria-label="Close">✕</button></div>
    <div class="modal-body"><form id="path-form" onsubmit="return submitPath(event)">
      <div class="field-row">
        <div class="field" data-f="name"><label>Student name</label><input class="input" name="name" placeholder="Full name"/><div class="err">Please enter your name</div></div>
        <div class="field" data-f="mobile"><label>Mobile number</label><input class="input" name="mobile" inputmode="numeric" placeholder="10-digit mobile number"/><div class="err">Enter a valid mobile number</div></div>
      </div>
      <div class="field-row">
        <div class="field"><label>Current stage</label><select name="stage"><option value="">Select</option>${PATH_STAGES.map(x=>`<option ${c.stage===x?'selected':''}>${x}</option>`).join('')}</select></div>
        <div class="field"><label>City</label><input class="input" name="city" placeholder="Your city"/></div>
      </div>
      ${c.kind==='apply'?`<div class="field"><label>Course you want</label><select name="course"><option value="">Select a course</option>${State.catalog.map(x=>`<option value="${esc(x.name)}">${esc(x.name)}</option>`).join('')}</select></div>
      <div class="field"><label>Colleges you like (up to 5)</label><div class="pm-chips">${cols.map(x=>`<button type="button" class="pm-chip ${c.picked.includes(x.id)?'on':''}" data-id="${x.id}" onclick="pathPick('${x.id}')">${esc(x.name)}</button>`).join('')}</div></div>`:''}
      ${c.kind==='certificate'?`<div class="field"><label>What do you want to learn?</label><input class="input" name="topic" value="${esc(c.topic||'')}" placeholder="For example: data, design, accounts, marketing"/></div>`:''}
      ${c.kind==='counselling'?`<div class="field"><label>What worries you most? (optional)</label><textarea class="input" name="note" rows="2" placeholder="Course choice, fees, career, anything"></textarea></div>`:''}
      <button class="btn btn-primary btn-block" type="submit">${cfg.btn}</button>
      <p class="no-spam">🔒 We use your details only to contact you about this request.</p>
    </form></div></div></div>`;
}
async function submitPath(e){
  e.preventDefault(); const f=e.target, c=State.pathCtx, cfg=PATH_CFG[c.kind];
  const name=f.name.value.trim(), mobile=f.mobile.value.trim(); let ok=true;
  f.querySelectorAll('.field[data-f]').forEach(x=>x.classList.remove('invalid'));
  if(!name){ f.querySelector('[data-f="name"]').classList.add('invalid'); ok=false; }
  if(!validMobile(mobile)){ f.querySelector('[data-f="mobile"]').classList.add('invalid'); ok=false; }
  if(!ok) return false;
  const picked = c.picked.map(id=>{ const x=collegeById(id); return x?x.name:''; }).filter(Boolean);
  const bits=[]; if(c.goal) bits.push('Goal: '+c.goal); if(f.stage.value) bits.push('Stage: '+f.stage.value); if(f.city.value.trim()) bits.push('City: '+f.city.value.trim());
  if(f.topic&&f.topic.value.trim()) bits.push('Wants: '+f.topic.value.trim()); if(f.note&&f.note.value.trim()) bits.push('Note: '+f.note.value.trim());
  const rec={ id:uid('enq'), name, mobile:mobile.replace(/\D/g,'').slice(-10), email:'', course:(f.course&&f.course.value)||'', college:picked.join(', '), location:f.city.value.trim(), qualification:f.stage.value, message:'[Home - '+cfg.tag+'] '+bits.join(' | '), status:'New' };
  try{ const {error}=await sb.from('enquiries').insert([rec]); if(error) throw error; }catch(err){ showToast('Could not submit. Please try again.'); return false; }
  State.enquiries.unshift(Object.assign({date:new Date().toISOString()},rec));
  c.submitted=true; renderPathModal(); return false;
}

function toggleCompare(id){
  const i = State.compareIds.indexOf(id);
  if(i>-1) State.compareIds.splice(i,1);
  else {
    if(State.compareIds.length>=4){ showToast('You can compare up to 4 colleges at a time'); return; }
    State.compareIds.push(id);
  }
  render();
}
function removeFromCompare(id){ State.compareIds = State.compareIds.filter(x=>x!==id); render(); }
function clearCompare(){ State.compareIds = []; State.compareOpen = false; render(); }
function openCompare(){ if(State.compareIds.length<2){ showToast('Shortlist at least 2 colleges to compare'); return; } State.compareOpen = true; render(); }
function closeCompare(){ State.compareOpen = false; render(); }

function mobileCtaBar(){
  const r=String(State.route||'');
  if(r.startsWith('/college/')||r.startsWith('/admin')||r.startsWith('/student')||r==='/cuet') return '';
  return `<div class="m-bar" role="region" aria-label="Quick actions"><button type="button" class="m-bar-b fill" onclick="openEnquiry(null,null)">Book free counselling</button></div>`;
}
function compareBar(){
  if(!State.compareIds.length) return '';
  const list = State.compareIds.map(id=>collegeById(id)).filter(Boolean);
  return `
  <div class="compare-bar">
    <div class="container compare-bar-inner">
      <div class="cb-items">
        ${list.map(c=>`<span class="cb-chip">${esc(c.name)} <button onclick="removeFromCompare('${c.id}')" aria-label="Remove">✕</button></span>`).join('')}
      </div>
      <div class="cb-actions">
        <button class="btn btn-ghost btn-sm" onclick="clearCompare()">Clear</button>
        <button class="btn btn-primary btn-sm" onclick="openCompare()">Compare (${list.length})</button>
      </div>
    </div>
  </div>`;
}

function compareModalHtml(){
  if(!State.compareOpen) return '';
  const list = State.compareIds.map(id=>collegeById(id)).filter(Boolean);
  if(list.length<2) return '';
  const rows = [
    ['City / State', c=>`${esc(c.city)}, ${esc(c.abroad? (c.country||c.state) : c.state)}`],
    ['Type', c=>esc(c.type)],
    ['Established', c=>c.established],
    ['Rating', c=>`★ ${c.rating}`],
    ['Starting Fee', c=>fmtFee(minFee(c))],
    ['Courses Offered', c=>c.courses.slice(0,4).map(x=>esc(courseName(x.courseId))).join(', ') + (c.courses.length>4?` +${c.courses.length-4} more`:'')],
    ['Online Degree?', c=>c.onlineDegree?'Yes':'No'],
    ['Study Abroad?', c=>c.abroad?'Yes':'No']
  ];
  return `
  <div class="modal-overlay" onclick="if(event.target===this) closeCompare()">
    <div class="modal compare-modal">
      <div class="modal-head">
        <div><h3>Compare Colleges</h3><p>Side-by-side comparison of your shortlisted colleges</p></div>
        <button class="modal-close" onclick="closeCompare()">✕</button>
      </div>
      <div class="modal-body">
        <div class="compare-table-wrap">
          <table class="compare-table">
            <thead><tr><th></th>${list.map(c=>`<th>${esc(c.name)}<div class="ct-actions"><a href="/college/${c.id}" onclick="closeCompare()">View →</a></div></th>`).join('')}</tr></thead>
            <tbody>
              ${rows.map(([label,fn])=>`<tr><td class="rl">${label}</td>${list.map(c=>`<td>${fn(c)}</td>`).join('')}</tr>`).join('')}
              <tr><td class="rl"></td>${list.map(c=>`<td><button class="btn btn-primary btn-sm" onclick="closeCompare();openEnquiry('${c.id}',null);">Enquire</button></td>`).join('')}</tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>`;
}

function collegeCard(c){
  const fee = minFee(c);
  const inCompare = State.compareIds.includes(c.id);
  const loc = `${esc(c.city)}, ${esc(c.abroad? (c.country||c.state) : c.state)}`;
  const art = `${c.imageUrl? `center/cover no-repeat url('${esc(c.imageUrl)}'), `:''}${gradientFor(c.id)}`;
  const pin = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>';
  const ico = d=>`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  return `
  <article class="uc" data-cid="${c.id}">
    <button type="button" class="uc-heart ${isSaved(c.id)?'on':''}" onclick="toggleSave('${c.id}')" aria-label="${isSaved(c.id)?'Remove from shortlist':'Add to shortlist'}" aria-pressed="${isSaved(c.id)}"><span aria-hidden="true">${isSaved(c.id)?'♥':'♡'}</span>${isSaved(c.id)?'Shortlisted':'Shortlist'}</button>
    <button type="button" class="uc-cmp-top ${inCompare?'on':''}" onclick="toggleCompare('${c.id}')" aria-pressed="${inCompare}"><span aria-hidden="true">${inCompare?'✓':'⇄'}</span>${inCompare?'Added':'Compare'}</button>
    <a href="/college/${c.id}" class="uc-art" style="background:${art};" aria-label="${esc(c.name)}">
      <span class="uc-dots"></span>
      ${c.imageUrl?'':`<span class="uc-mono">${esc(initials(c.name))}</span>`}
      <span class="uc-badge">${esc(initials(c.name))}</span>
    </a>
    <div class="uc-body">
      <div class="uc-loc">${pin}<span>${loc}</span><span class="uc-rate">★ ${c.rating}</span></div>
      <h3 class="uc-name"><a href="/college/${c.id}">${esc(c.name)}</a></h3>
      ${c.ranking? `<span class="uc-pill">${esc(c.ranking)}</span>` : '<span class="uc-pill ghost">Verified listing</span>'}
      <ul class="uc-meta">
        <li>${ico('M4 7h16M4 12h16M4 17h10')}<span><b>${fmtFeeLacs(fee)}</b> total fees from</span></li>
        <li>${ico('M4 5h16v14H4zM4 10h16')}<span>${c.type? esc(c.type)+' · ' : ''}${c.courses.length} course${c.courses.length===1?'':'s'}${c.established? ' · Est. '+c.established : ''}</span></li>
      </ul>
      <div class="uc-btns">
        <a class="uc-b out" href="/college/${c.id}">View college</a>
        <button type="button" class="uc-b fill" onclick="openEnquiry('${c.id}',null)">Free 1:1 counselling</button>
      </div>
    </div>
  </article>`;
}

function courseTile(c){
  const count = collegesForCourse(c.id).length;
  return `<a class="course-tile" href="/courses/${c.id}" style="display:block;">
    <span class="lvl">${esc(c.level)}</span>
    <h4>${esc(c.name)}</h4>
    <div class="count">${count} college${count===1?'':'s'} offering this · ${esc(c.duration)}</div>
  </a>`;
}

/* ================= COLLEGE LISTING ================= */
function applyListingFilters(list){
  const f = State.listingFilters;
  let out = list.filter(c=>{
    if(f.city && c.city !== f.city) return false;
    if(f.courseId && !c.courses.some(x=>x.courseId===f.courseId)) return false;
    if(f.level && !c.courses.some(x=>courseLevel(x.courseId)===f.level)) return false;
    if(f.type && c.type !== f.type) return false;
    if(f.popularOnly && c.rating < 4.4) return false;
    if(f.fee){
      const mf = minFee(c); if(mf==null) return false;
      if(f.fee==='u1' && !(mf < 100000)) return false;
      if(f.fee==='1-3' && !(mf >= 100000 && mf <= 300000)) return false;
      if(f.fee==='3-6' && !(mf > 300000 && mf <= 600000)) return false;
      if(f.fee==='6p' && !(mf > 600000)) return false;
    }
    if(f.q){
      const q = f.q.toLowerCase();
      const hay = (c.name+' '+c.city+' '+c.state+' '+c.courses.map(x=>courseName(x.courseId)).join(' ')).toLowerCase();
      if(!hay.includes(q)) return false;
    }
    return true;
  });
  const sort = State.listingSort;
  if(sort==='popular') out.sort((a,b)=>b.rating-a.rating);
  else if(sort==='low') out.sort((a,b)=>(minFee(a)||0)-(minFee(b)||0));
  else if(sort==='high') out.sort((a,b)=>(minFee(b)||0)-(minFee(a)||0));
  else if(sort==='new') out.sort((a,b)=>b.established-a.established);
  return out;
}


/* ================= Colleges: browse by course and city ================= */
function listingBrowse(){
  const all = publishedColleges(), f = State.listingFilters;
  const T = [['Engineering','B.Tech','⚙️'],['Management','BBA','📊'],['MBA','MBA','🎓'],['Computer Applications','BCA','💻'],['Commerce','B.Com','📘'],['Media and Journalism','Journalism','🎙️']];
  const cnt = q => all.filter(c=>(c.name+' '+c.courses.map(x=>courseName(x.courseId)).join(' ')).toLowerCase().includes(q.toLowerCase())).length;
  const tiles = T.map(t=>({n:t[0],q:t[1],i:t[2],c:cnt(t[1])})).filter(t=>t.c>0);
  const byCity = {}; all.forEach(c=>{ byCity[c.city]=(byCity[c.city]||0)+1; });
  const cities = Object.keys(byCity).sort((a,b)=>byCity[b]-byCity[a]).slice(0,8);
  return `<div class="lb">
    <h3>Browse by course</h3>
    <div class="lb-tiles">${tiles.map(t=>`<button type="button" class="${f.q===t.q?'on':''}" onclick="listingPick('q','${t.q}')"><i>${t.i}</i><strong>${t.n}</strong><span>${t.c} college${t.c===1?'':'s'}</span></button>`).join('')}</div>
    <h3>Browse by city</h3>
    <div class="lb-chips">${cities.map(c=>`<button type="button" class="${f.city===c?'on':''}" onclick="listingPick('city','${esc(c)}')">${esc(c)} <small>${byCity[c]}</small></button>`).join('')}</div>
  </div>`;
}
function listingPick(kind,val){ const f=State.listingFilters; if(kind==='q'){ f.q = f.q===val?'':val; } else { f.city = f.city===val?'':val; } render(); }

function pageCollegeListing(){
  const all = publishedColleges();
  const filtered = applyListingFilters(all);
  const f = State.listingFilters;
  const activeChips = [];
  if(f.city) activeChips.push(['City: '+f.city, ()=>{f.city='';}]);
  if(f.courseId) activeChips.push(['Course: '+courseName(f.courseId), ()=>{f.courseId='';}]);
  if(f.level) activeChips.push(['Level: '+f.level, ()=>{f.level='';}]);
  if(f.type) activeChips.push(['Type: '+f.type, ()=>{f.type='';}]);
  if(f.fee) activeChips.push(['Fee: '+({u1:'Under ₹1L','1-3':'₹1L–3L','3-6':'₹3L–6L','6p':'₹6L+'}[f.fee]), ()=>{f.fee='';}]);
  if(f.popularOnly) activeChips.push(['Popular only', ()=>{f.popularOnly=false;}]);
  if(f.q) activeChips.push(['"'+f.q+'"', ()=>{f.q='';}]);

  return `
  <section class="section" style="padding-top:36px;">
    <div class="container">
      <div class="section-head">
        <div><span class="kicker">Colleges</span><h1>Explore colleges</h1><p>Filter by location, course, fee range and more.</p></div>
        <img src="/college-illustration.webp" alt="Students walking into a college campus" width="400" height="267" loading="lazy" decoding="async" style="max-width:360px;width:100%;height:auto;border-radius:16px;">
      </div>
      ${listingBrowse()}
      <div style="margin-bottom:22px;">
        <input class="input" id="listing-search-input" style="max-width:420px;" placeholder="Search colleges, courses or locations" value="${esc(f.q)}" oninput="onListingSearchInput(this.value)"/>
      </div>
      <div class="listing-layout">
        <aside class="filters">
          <h4>Filters</h4>
          <div class="filter-group">
            <label class="title">Location</label>
            <select onchange="State.listingFilters.city=this.value; render();">
              <option value="">All locations</option>
              ${uniqueCities().map(c=>`<option value="${esc(c)}" ${f.city===c?'selected':''}>${esc(c)}</option>`).join('')}
            </select>
          </div>
          <div class="filter-group">
            <label class="title">Course</label>
            <select onchange="State.listingFilters.courseId=this.value; render();">
              <option value="">All courses</option>
              ${State.catalog.map(c=>`<option value="${c.id}" ${f.courseId===c.id?'selected':''}>${esc(c.name)}</option>`).join('')}
            </select>
          </div>
          <div class="filter-group">
            <label class="title">Course level</label>
            <select onchange="State.listingFilters.level=this.value; render();">
              <option value="">All levels</option>
              <option value="UG" ${f.level==='UG'?'selected':''}>Undergraduate</option>
              <option value="PG" ${f.level==='PG'?'selected':''}>Postgraduate</option>
            </select>
          </div>
          <div class="filter-group">
            <label class="title">Fee range</label>
            <select onchange="State.listingFilters.fee=this.value; render();">
              <option value="">Any fee</option>
              <option value="u1" ${f.fee==='u1'?'selected':''}>Under ₹1 Lakh</option>
              <option value="1-3" ${f.fee==='1-3'?'selected':''}>₹1L – ₹3L</option>
              <option value="3-6" ${f.fee==='3-6'?'selected':''}>₹3L – ₹6L</option>
              <option value="6p" ${f.fee==='6p'?'selected':''}>₹6L and above</option>
            </select>
          </div>
          <div class="filter-group">
            <label class="title">University type</label>
            <select onchange="State.listingFilters.type=this.value; render();">
              <option value="">All types</option>
              <option value="Private" ${f.type==='Private'?'selected':''}>Private</option>
              <option value="Deemed" ${f.type==='Deemed'?'selected':''}>Deemed</option>
              <option value="Foreign" ${f.type==='Foreign'?'selected':''}>Foreign (Study Abroad)</option>
            </select>
          </div>
          <div class="filter-group">
            <label class="filter-option"><input type="checkbox" ${f.popularOnly?'checked':''} onchange="State.listingFilters.popularOnly=this.checked; render();"/> Popular colleges (4.4★ &amp; above)</label>
          </div>
          <button class="btn btn-ghost btn-block" onclick="resetListingFilters()">Clear all filters</button>
        </aside>
        <div>
          <div class="listing-toolbar">
            <span class="count">${filtered.length} college${filtered.length===1?'':'s'} found</span>
            <div class="sort"><span>Sort by</span>
              <select onchange="State.listingSort=this.value; render();">
                <option value="popular" ${State.listingSort==='popular'?'selected':''}>Popular</option>
                <option value="low" ${State.listingSort==='low'?'selected':''}>Fees: Low to High</option>
                <option value="high" ${State.listingSort==='high'?'selected':''}>Fees: High to Low</option>
                <option value="new" ${State.listingSort==='new'?'selected':''}>Newest</option>
              </select>
            </div>
          </div>
          ${activeChips.length? `<div class="chips-active">${activeChips.map((c,i)=>`<span class="chip-active">${esc(c[0])}<button onclick="clearListingChip(${i})">✕</button></span>`).join('')}</div>`:''}
          <div id="listing-results">${filtered.length? `<div class="grid-colleges">${filtered.map(collegeCard).join('')}</div>` : emptyState('No colleges match your filters','Try widening your search — clear a filter or search a different city or course.','Clear filters','resetListingFilters()')}</div>
        </div>
      </div>
    </div>
  </section>`;
}
let __listingChipRefs = [];
function clearListingChip(i){
  const f = State.listingFilters;
  const keys = ['city','courseId','level','type','fee','popularOnly','q'];
  // recompute active in same order as render to find which key to clear
  const active = [];
  if(f.city) active.push('city');
  if(f.courseId) active.push('courseId');
  if(f.level) active.push('level');
  if(f.type) active.push('type');
  if(f.fee) active.push('fee');
  if(f.popularOnly) active.push('popularOnly');
  if(f.q) active.push('q');
  const key = active[i];
  if(key==='popularOnly') f.popularOnly=false; else f[key]='';
  render();
}
function resetListingFilters(){ State.listingFilters = { city:'', courseId:'', level:'', fee:'', type:'', popularOnly:false, q:'' }; render(); }
function renderListingResults(){ render(); }

function emptyState(title, sub, btnLabel, btnAction){
  return `<div class="empty-state">
    <div class="glyph">⌕</div>
    <h3>${esc(title)}</h3>
    <p>${esc(sub)}</p>
    ${btnLabel? `<button class="btn btn-outline btn-sm" onclick="${btnAction}">${esc(btnLabel)}</button>`:''}
  </div>`;
}

/* ================= COLLEGE DETAIL ================= */
State.detailTab = 'courses';
function breadcrumb(items){
  // items: [{name, hash}] — last item has no link (current page)
  const html = `<nav class="breadcrumb" aria-label="Breadcrumb">${items.map((it,i)=>
    i===items.length-1 ? `<span aria-current="page">${esc(it.name)}</span>` : `<a href="${it.hash}">${esc(it.name)}</a><span class="sep">›</span>`
  ).join('')}</nav>`;
  const jsonLd = { "@context":"https://schema.org","@type":"BreadcrumbList",
    "itemListElement": items.map((it,i)=>({ "@type":"ListItem","position":i+1,"name":it.name,"item": it.hash? 'https://exampoll.online/'+it.hash.replace('/','') : undefined })) };
  return { html, jsonLd };
}
function cdEmiCalc(P,rate,years,mor){ const r=rate/12/100, n=years*12, pr=P+P*(rate/100)*mor; return r===0? pr/n : pr*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1); }
function cdEmi(rate,years,mor){ const el=document.getElementById('cd-rng'); if(!el) return; const P=+el.value; const a=document.getElementById('cd-amt'), e=document.getElementById('cd-emi'); if(a) a.textContent=fmtINR(P); if(e) e.textContent=fmtINR(cdEmiCalc(P,rate,years,mor)); }
function cdSide(k){ ['loan','counsel'].forEach(x=>{ const t=document.getElementById('cd-ht-'+x), p=document.getElementById('cd-hp-'+x); if(t) t.classList.toggle('on',x===k); if(p) p.hidden = x!==k; }); }
function cdJump(e,id){ e.preventDefault(); const el=document.getElementById('cd-'+id); if(el) el.scrollIntoView({behavior:'smooth',block:'start'}); try{ history.replaceState(null,'',location.pathname+'#cd-'+id); }catch(x){} }
document.addEventListener('click',function(e){ const card=e.target.closest&&e.target.closest('.ccard2[data-cid],.uc[data-cid]'); if(!card) return; if(e.target.closest('a,button,input,label,select,textarea')) return; go('/college/'+card.dataset.cid); });
function pageCollegeDetail(id){
  const c = collegeById(id);
  if(!c || !c.published){
    return `<section class="section"><div class="container">${emptyState('College not found','This listing may have been removed or unpublished.','Browse all colleges',"go('/colleges')")}</div></section>`;
  }
  const tabs = [['overview','Overview'],['courses','Courses & Fees'],['placement','Placement'],['admission','Admission Info']];
  const secHTML = {};
  for(const tab of ['overview','courses','placement','gallery','admission']){
  let tabContent = '';
  if(tab==='overview'){
    tabContent = `
      <div class="card-plain">
        <h3>About ${esc(c.name)}</h3>
        <p style="color:var(--slate);margin-top:10px;">${esc(c.description)}</p>
        ${c.address? `<p style="color:var(--slate);margin-top:10px;"><strong>Address:</strong> ${esc(c.address)}</p>` : ''}
        ${c.ranking? `<p style="color:var(--slate);margin-top:10px;"><strong>Ranking:</strong> ${esc(c.ranking)}</p>` : ''}
        <p style="color:var(--slate);margin-top:10px;"><strong>Rating:</strong> ★ ${c.rating}/5 (${(c.reviewCount||0).toLocaleString('en-IN')} reviews)</p>
        <h3 style="margin-top:24px;">Highlights</h3>
        <div class="highlight-list">${c.highlights.map(h=>`<div class="highlight-item"><span class="tick">✓</span>${esc(h)}</div>`).join('')}</div>
      </div>`;
  } else if(tab==='placement'){
    tabContent = `<div class="card-plain"><h3>Placement</h3>
      <p style="color:var(--slate);margin-top:10px;white-space:pre-line;">${esc(c.placement || `${c.name} has an active placement cell — ask an Exampoll counsellor for the latest placement report.`)}</p>
      <button class="btn btn-primary" style="margin-top:14px;" onclick="openEnquiry('${c.id}',null)">Ask for Placement Report</button>
    </div>`;
  } else if(tab==='courses'){
    tabContent = `
      <div class="card-plain">
        <h3>Courses &amp; Fees</h3>
        <div class="tbl-scroll"><table class="fees-table">
          <thead><tr><th>Course</th><th>Duration</th><th>Mode</th><th>Fee (total)</th><th></th></tr></thead>
          <tbody>
            ${c.courses.map(cc=>`<tr>
              <td class="cn"><strong>${esc(courseName(cc.courseId))}</strong></td>
              <td class="cd" data-l="Duration">${esc(cc.duration)}</td>
              <td class="cm" data-l="Mode">${esc(cc.mode)}</td>
              <td class="fee">${fmtFee(cc.fee)}</td>
              <td class="cb"><button class="btn btn-primary btn-sm" onclick="openEnquiry('${c.id}','${cc.courseId}')">Enquire</button></td>
            </tr>`).join('')}
          </tbody>
        </table></div>
      </div>`;
  } else if(tab==='gallery'){
    tabContent = `<div class="card-plain"><h3>Campus Gallery</h3>
      <div class="gallery-grid">${[0,1,2,3,4,5].map(i=>`<div class="gallery-tile" style="background:${GRADIENTS[(i+ c.name.length)%GRADIENTS.length]}">${esc(initials(c.name))}</div>`).join('')}</div>
    </div>`;
  } else {
    tabContent = `<div class="card-plain"><h3>Admission Information</h3>
      <p style="color:var(--slate);margin-top:10px;white-space:pre-line;">${esc(c.admissionProcess || `Admissions at ${c.name} are typically based on qualifying exam scores, academic record and, for select programmes, a personal interview.`)}</p>
      <p style="color:var(--slate);margin-top:10px;">Submit an enquiry and an Exampoll counsellor will confirm current eligibility, intake dates and application steps for your preferred course.</p>
      <button class="btn btn-primary" style="margin-top:14px;" onclick="openEnquiry('${c.id}',null)">Get Admission Guidance</button>
    </div>`;
  }
  secHTML[tab] = tabContent;
  }
  if(State._cdH!==id){ State._cdH=id; setTimeout(()=>{ const h=location.hash.slice(1); const el=/^cd-/.test(h)&&document.getElementById(h); if(el) el.scrollIntoView(); },60); }
  const emiCfg = c.abroad ? LOAN_CFG.abroad : LOAN_CFG.india;
  const emiAmt = Math.min(emiCfg.max, Math.max(emiCfg.min, Math.round((minFee(c)||emiCfg.amount)/emiCfg.step)*emiCfg.step));
  const emiNow = cdEmiCalc(emiAmt, emiCfg.rate, emiCfg.years, emiCfg.mor);

  return `
  <section class="section" style="padding-top:28px;padding-bottom:8px;">
    <div class="container">
      ${breadcrumb([{name:'Home',hash:'/'},{name:'Colleges',hash:'/colleges'},{name:c.name}]).html}
      <div class="detail-hero" style="background:${c.imageUrl? `center/cover no-repeat url('${esc(c.imageUrl)}'), ` : ''}${gradientFor(c.id)};">
        <div class="dots"></div>
        <div class="detail-hero-top">
          <div class="detail-logo">${esc(initials(c.name))}</div>
          ${c.highlights.slice(0,3).length? `<div class="badge-row">${c.highlights.slice(0,3).map(h=>`<span class="trust-badge">✓ ${esc(h)}</span>`).join('')}</div>` : ''}
        </div>
        <div class="inner">
          <div>
            <h1>${esc(c.name)}</h1>
            <div class="sub">📍 ${esc(c.address ? c.address+', ' : '')}${esc(c.city)}, ${esc(c.abroad? (c.country||c.state) : c.state)} &nbsp;·&nbsp; ${esc(c.type)} &nbsp;·&nbsp; Est. ${c.established} &nbsp;·&nbsp; ★ ${c.rating} (${(c.reviewCount||0).toLocaleString('en-IN')} reviews)</div>
            ${c.cuetAccepted ? '<a class="trust-badge" href="/cuet" data-native style="margin-top:12px;display:inline-flex;text-decoration:none;">🎓 Accepts CUET scores · See the CUET guide →</a>' : ''}
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button class="btn btn-outline" style="background:rgba(255,255,255,.95);" onclick="openEnquiry('${c.id}',null)">📄 Get Brochure</button>
            <button class="btn btn-primary" onclick="openEnquiry('${c.id}',null)">Book free 1:1 counselling</button>
            ${saveBtn(c.id)}
          </div>
        </div>
      </div>
      <nav class="cd-nav" aria-label="College sections">${tabs.map(t=>`<a href="#cd-${t[0]}" onclick="cdJump(event,'${t[0]}')">${t[1]}</a>`).join('')}</nav>
      <div class="detail-layout">
        <div class="cd-stack">${tabs.map(t=>`<section class="cd-sec" id="cd-${t[0]}">${secHTML[t[0]]}</section>`).join('')}</div>
        <div class="sidebar-card">
          <div class="card-plain cd-one">
            <span class="cd-one-tag">Free 1:1 counselling</span>
            <h3>Talk to a counsellor about ${esc(c.name.split(' ').slice(0,4).join(' '))}</h3>
            <ul><li>Pick the right course and branch</li><li>Check fees, eligibility and intake</li><li>Get help with every application step</li></ul>
            <button class="btn btn-primary btn-block" onclick="openEnquiry('${c.id}',null)">Book my 1:1 call</button>
            <p>A counsellor calls you back. No commission, no pressure.</p>
          </div>
          <div class="card-plain">
            <h3 style="font-size:15px;">Quick facts</h3>
            <div style="margin-top:12px;display:flex;flex-direction:column;gap:10px;font-size:13.5px;">
              <div style="display:flex;justify-content:space-between;"><span style="color:var(--slate-light);">Type</span><strong>${esc(c.type)}</strong></div>
              <div style="display:flex;justify-content:space-between;"><span style="color:var(--slate-light);">Established</span><strong>${c.established}</strong></div>
              <div style="display:flex;justify-content:space-between;"><span style="color:var(--slate-light);">Courses</span><strong>${c.courses.length}</strong></div>
              <div style="display:flex;justify-content:space-between;"><span style="color:var(--slate-light);">Starting fee</span><strong class="mono">${fmtFee(minFee(c))}</strong></div>
            </div>
            <button class="btn btn-primary btn-block" style="margin-top:18px;" onclick="openEnquiry('${c.id}',null)">Enquire Now</button>
            <a href="/colleges" class="btn btn-outline btn-block" style="margin-top:10px;">← Back to all colleges</a>
          </div>
          <div class="card-plain cd-help" id="cd-help">
            <div class="cd-htabs" role="tablist">
              <button type="button" role="tab" class="on" id="cd-ht-loan" onclick="cdSide('loan')">💳 Education loan</button>
              <button type="button" role="tab" id="cd-ht-counsel" onclick="cdSide('counsel')">🧭 Counselling</button>
            </div>
            <div class="cd-hp" id="cd-hp-loan">
              <p class="cd-hq">Estimate your EMI for ${esc(c.name.split(' ').slice(0,3).join(' '))}</p>
              <div class="cd-emi-row"><span>Loan amount</span><strong id="cd-amt">${fmtINR(emiAmt)}</strong></div>
              <input type="range" id="cd-rng" min="${emiCfg.min}" max="${emiCfg.max}" step="${emiCfg.step}" value="${emiAmt}" oninput="cdEmi(${emiCfg.rate},${emiCfg.years},${emiCfg.mor})" aria-label="Loan amount">
              <div class="cd-emi-box"><span>Estimated EMI</span><strong id="cd-emi">${fmtINR(emiNow)}</strong><small>per month for ${emiCfg.years} years at ${emiCfg.rate}% (indicative)</small></div>
              <p class="cd-fine">Actual rate, fees and approval are decided by the lender.</p>
              <button class="btn btn-primary btn-block" onclick="openEnquiry('${c.id}',null)">Check loan eligibility</button>
              <a href="/education-loan" class="cd-more">How education loans work →</a>
            </div>
            <div class="cd-hp" id="cd-hp-counsel" hidden>
              <p class="cd-hq">Talk to a free counsellor</p>
              <ul class="cd-list"><li>Pick the right course and branch</li><li>Check fees, eligibility and intake dates</li><li>Understand the admission steps</li></ul>
              <p class="cd-fine">No commission, no pressure.</p>
              <button class="btn btn-primary btn-block" onclick="openEnquiry('${c.id}',null)">Get free counselling</button>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="cd-bar"><button type="button" class="cd-bar-b out" onclick="openEnquiry('${c.id}',null)">Get brochure</button><button type="button" class="cd-bar-b fill" onclick="openEnquiry('${c.id}',null)">Book 1:1 counselling</button></div>
  </section>`;
}

/* ================= STUDY ABROAD ================= */
function countryMeta(name){
  const map = {
    'Canada':'🇨🇦','Australia':'🇦🇺','UK':'🇬🇧','United Kingdom':'🇬🇧','Singapore':'🇸🇬','USA':'🇺🇸','United States':'🇺🇸','Germany':'🇩🇪','Ireland':'🇮🇪','New Zealand':'🇳🇿'
  };
  return map[name] || '🌍';
}
function pageStudyAbroad(country){
  const all = abroadColleges();
  if(!country){
    const countries = {};
    const cnames = {};
    all.forEach(c=>{ const cn = c.country || c.state; countries[cn] = (countries[cn]||0) + 1; (cnames[cn]=cnames[cn]||[]).push(c.name); });
    const names = Object.keys(countries).sort();
    return `
    <section class="section" style="padding-top:36px;">
      <div class="container">
        <div class="section-head">
          <div><span class="kicker">Study Abroad</span><h1>Choose a country to explore</h1><p>Options after 12th and PG. Pick a country to see its universities and courses, or read the full IELTS guide.</p></div>
        </div>
        ${names.length? `<div class="country-grid">${names.map(n=>`
          <a class="country-card" href="/study-abroad/${encodeURIComponent(n)}">
            <div class="flag">${countryMeta(n)}</div>
            <h3>${esc(n)}</h3>
            <p>${countries[n]} ${countries[n]===1?'university':'universities'} listed</p>
            <p class="uni-names">${cnames[n].slice(0,3).map(esc).join(' · ')}${cnames[n].length>3?' · +'+(cnames[n].length-3)+' more':''}</p>
            <span class="go">Explore ${esc(n)} →</span>
          </a>`).join('')}
          <a class="country-card" href="/ielts-preparation" data-native>
            <div class="flag">📝</div>
            <h3>IELTS preparation</h3>
            <p>Full details: test format, band score, study plan</p>
            <span class="go">Read IELTS guide →</span>
          </a></div>` : emptyState('No abroad universities listed yet','Our team is adding overseas universities — check back soon.','Talk to a counsellor',"openEnquiry(null,null)")}
      <div class="od-cta" style="margin-top:28px;"><div><h2>Talk to a counsellor</h2><p>Free help with countries, universities, IELTS and student visa.</p></div><div class="od-cta-b"><button type="button" class="btn btn-primary btn-lg" onclick="openEnquiry(null,null)">Talk to a counsellor</button></div></div>
      </div>
    </section>`;
  }
  const list = all.filter(c=>(c.country || c.state)===country);
  return `
  <section class="section" style="padding-top:36px;">
    <div class="container">
      <a href="/study-abroad" class="link-arrow">← All countries</a>
      <div class="section-head" style="margin-top:14px;">
        <div><span class="kicker">Study Abroad · ${countryMeta(country)} ${esc(country)}</span><h1>Universities &amp; courses in ${esc(country)}</h1><p>Compare universities, courses and fees for studying in ${esc(country)}.</p></div>
      </div>
      ${list.length? `<div class="grid-colleges">${list.map(collegeCard).join('')}</div>` : emptyState(`No universities listed for ${esc(country)} yet`,'Our team is onboarding this country — check back soon.','Talk to a counsellor',"openEnquiry(null,null)")}
    <div class="od-cta" style="margin-top:28px;"><div><h2>Talk to a counsellor</h2><p>Free help with countries, universities, IELTS and student visa.</p></div><div class="od-cta-b"><button type="button" class="btn btn-primary btn-lg" onclick="openEnquiry(null,null)">Talk to a counsellor</button></div></div>
    </div>
  </section>`;
}

/* ================= ONLINE DEGREES ================= */
function onlineTabColleges(tab){
  if(tab==='all') return onlineDegreeColleges();
  return onlineDegreeColleges().filter(c=>{
    const cs=(c.courses||[]).filter(x=>x.mode==='Online' || c.onlineDegree);
    return cs.some(x=>{ const n=courseName(x.courseId), lv=courseLevel(x.courseId); const mba=/mba/i.test(n);
      return tab==='mba'? mba : tab==='pg'? (lv==='PG' && !mba) : (lv==='UG'); });
  });
}
function setOnlineTab(t){ State.onlineTab=t; render(); }
const OD_FAQ = [
  {q:'Are online degrees valid in India?', a:'Online degrees from universities approved by UGC-DEB for the programme and year are recognised under UGC rules. Always confirm the approval for your exact programme on the official UGC-DEB website before you apply.'},
  {q:'What is the difference between an online degree and a distance degree?', a:'Online programmes are delivered mainly through a digital learning platform, with online classes and assessments. Open and distance learning relies more on study material and contact sessions. Check which mode the university offers for your programme.'},
  {q:'Who can apply for an online degree?', a:"Eligibility depends on the university and the programme. UG programmes generally need Class 12 and PG programmes need a bachelor's degree. Check the university's admission page for exact marks and subject rules."},
  {q:'How do I compare online universities?', a:'Compare UGC-DEB approval, NAAC grade, the total programme fee, how exams are held and what student support you get. Exampoll shows courses and college details side by side, and a counsellor can help you shortlist at no cost.'},
  {q:'Do employers accept online degrees?', a:'Many employers accept UGC-approved online degrees, but policies differ by employer and role. For government jobs and higher studies, check the rules of the recruiting body or institution for your programme.'},
  {q:'Do online degree students get placement support?', a:'Many universities offer career services for online learners, such as resume help, job portals, webinars and virtual hiring drives. Campus-style placements and packages differ by university and programme, so ask each university for its latest placement report before you apply.'},
  {q:'How are exams held in online degrees?', a:'This depends on the university. Some conduct online proctored exams, and some ask students to appear at an exam centre. Check the exam mode in the programme details before you enrol.'},
  {q:'What is the total fee of an online degree?', a:'The fee depends on the university and programme. Ask for the full programme fee, not only the first semester, and check for exam, registration and learning material charges. Open a college page on Exampoll to see its fee details, or ask a counsellor.'},
  {q:'Can I do an online degree while working?', a:'Yes. Online programmes are designed for flexible study, with recorded lectures and weekend or evening live classes at many universities. Plan weekly study hours before you join.'},
  {q:'Can I study abroad or do an MBA after an online degree?', a:'Many institutions accept UGC-DEB approved online degrees for further study, but rules differ by institution and country. Check the admission rules of the place you want to apply to.'}
];
function itemListLd(name, arr, urlFn, nameFn){ if(!arr||!arr.length) return null; return { "@type":"ItemList", "name":name, "numberOfItems":arr.length, "itemListElement":arr.map((x,i)=>({ "@type":"ListItem", "position":i+1, "url":"https://exampoll.online"+urlFn(x), "name":nameFn(x) })) }; }
function odFaqLd(){ return { "@type":"FAQPage", "mainEntity": OD_FAQ.map(f=>({ "@type":"Question", "name":f.q, "acceptedAnswer":{ "@type":"Answer", "text":f.a } })) }; }
function odSetSort(v){ State.onlineSort=v; render(); }
function odFirstSentence(t,n){ t=String(t||'').replace(/\s+/g,' ').trim(); if(!t) return ''; const m=t.match(/^.*?[.!?](\s|$)/); let x=m?m[0].trim():t; if(x.length>n) x=x.slice(0,n-1).trim()+'…'; return x; }
function odOnlineCourses(c){ return (c.courses||[]).filter(x=>x.mode==='Online'||c.onlineDegree); }
function odCard(c){
  const cs=odOnlineCourses(c);
  const inCmp=State.compareIds.includes(c.id);
  const pl=odFirstSentence(c.placement,150);
  const hl=(c.highlights||[]).slice(0,3);
  const loc=`${esc(c.city)}, ${esc(c.state)}`;
  const art=`${c.imageUrl? `center/cover no-repeat url('${esc(c.imageUrl)}'), `:''}${gradientFor(c.id)}`;
  return `<article class="odc" data-cid="${c.id}">
    ${c.imageUrl?`<div class="odc-img" role="img" aria-label="${esc(c.name)}" style="background-image:url('${esc(c.imageUrl)}')"></div>`:''}
    <div class="odc-top"><a class="odc-logo" href="/college/${c.id}" style="background:${art}" aria-label="${esc(c.name)}">${c.imageUrl?'':esc(initials(c.name))}</a>
      <div class="odc-id"><h3><a href="/college/${c.id}">${esc(c.name)}</a></h3><div class="odc-loc">${loc} · ★ ${c.rating}</div>${c.ranking?`<span class="uc-pill">${esc(c.ranking)}</span>`:'<span class="uc-pill ghost">Verified listing</span>'}</div>
      </div>
    <div class="odc-grid">
      <div><h4>Online programmes</h4><div class="odc-chips">${cs.slice(0,6).map(x=>`<span>${esc(courseName(x.courseId))}${x.duration?' · '+esc(x.duration):''}</span>`).join('')||'<span>Ask a counsellor</span>'}${cs.length>6?`<span class="more">+${cs.length-6} more</span>`:''}</div></div>
      <div><h4>Placement and support</h4><p class="odc-pl">${pl?esc(pl):'Placement report shared by our counsellor on request.'}</p>${hl.length?`<ul class="odc-hl">${hl.map(h=>`<li>${esc(h)}</li>`).join('')}</ul>`:''}</div>
    </div>
    <div class="odc-btns"><a class="uc-b out" href="/college/${c.id}">View details</a><button type="button" class="uc-b out${inCmp?' on':''}" onclick="toggleCompare('${c.id}')" aria-pressed="${inCmp}">${inCmp?'✓ Added':'+ Compare'}</button><button type="button" class="uc-b fill" onclick="openEnquiry('${c.id}',null)">Get fees and free counselling</button></div>
  </article>`;
}
function pageOnlineDegrees(){
  const tab = State.onlineTab || 'all', sort=State.onlineSort||'rating';
  const TABS = {all:{n:'All Online Degrees',sub:'UG, PG and MBA',programs:['BBA','MBA','BCA','MCA']},ug:{n:'UG Degrees',sub:'After Class 12',programs:['BBA','BCA','B.Com','BA']},pg:{n:'PG Degrees',sub:'After graduation',programs:['MCA','M.Com','MA','MSc']},mba:{n:'Online MBA',sub:'For graduates and professionals',programs:['General MBA','Marketing','Finance','HR','Business Analytics']}};
  const T = TABS[tab];
  let list = onlineTabColleges(tab).slice();
  const feeOf=c=>{ const cs=odOnlineCourses(c); const v=minFee({courses:cs.length?cs:c.courses}); return v==null||!isFinite(v)?Infinity:v; };
  list.sort(sort==='name'? (a,b)=>String(a.name).localeCompare(b.name) : (a,b)=>(b.rating||0)-(a.rating||0));
  const all=onlineDegreeColleges();
  const lowest=all.map(feeOf).filter(isFinite).sort((a,b)=>a-b)[0];
  const stats=[]; if(all.length) stats.push([all.length+(all.length>=5?'+':''),'online colleges listed']); stats.push(['Free','counselling and comparison']);
  // programme table (data driven)
  const prog={}; all.forEach(c=>odOnlineCourses(c).forEach(x=>{ const n=courseName(x.courseId); const p=prog[n]=prog[n]||{n,colleges:new Set(),min:Infinity}; p.colleges.add(c.id); if(x.fee&&x.fee<p.min) p.min=x.fee; }));
  const progRows=Object.values(prog).sort((a,b)=>b.colleges.size-a.colleges.size).slice(0,10);
  const cmp=list.slice(0,6);
  const wa='https://wa.me/919950389803?text='+encodeURIComponent('Hello Exampoll, I want help choosing an online degree');
  return `
  <section class="odh"><div class="container odh-in">
    <div class="odh-txt"><span class="kicker">Online Degrees</span><h1>UGC-recognised online programmes</h1>
      <p>Study from anywhere with online degrees that carry the same recognition as regular programmes for most purposes. Compare fees and universities, then talk to a counsellor.</p>
      <ul class="odh-chips"><li>Compare colleges side by side</li><li>Placement and support details</li><li>Free counselling</li></ul>
      <div class="odh-cta"><a class="btn btn-primary btn-lg" href="#od-list" onclick="document.getElementById('od-list').scrollIntoView({behavior:'smooth'});return false;">Compare online colleges</a><button type="button" class="btn btn-outline btn-lg" onclick="openPath('apply')">Get free counselling</button></div>
      ${stats.length?`<div class="odh-stats">${stats.map(x=>`<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div>`:''}
    </div>
    <img src="/online-degree-illustration.webp" alt="Student attending an online degree class on a laptop" width="400" height="267" loading="lazy" decoding="async"/>
  </div></section>

  <section class="section" id="od-list" style="padding-top:28px;">
    <div class="container">
      <div class="od-tabs" role="tablist">${Object.keys(TABS).map(k=>`<button type="button" role="tab" aria-selected="${tab===k}" class="${tab===k?'on':''}" onclick="setOnlineTab('${k}')"><strong>${TABS[k].n}</strong><span>${TABS[k].sub}</span></button>`).join('')}</div>
      <div class="od-bar"><div class="od-progs"><span>Popular programmes:</span>${T.programs.map(x=>`<button type="button" onclick="openPath('apply','','${x}')">${x}</button>`).join('')}</div>
        <label class="od-sort">Sort by <select aria-label="Sort colleges" onchange="odSetSort(this.value)"><option value="rating"${sort==='rating'?' selected':''}>Rating: high to low</option><option value="name"${sort==='name'?' selected':''}>Name: A to Z</option></select></label></div>
      ${list.length? `<div class="od-list">${list.map(odCard).join('')}</div>` : `<div class="od-empty"><h3>${T.n} are being added</h3><p>Tell us what you want to study. A counsellor will share the right universities, fees and approvals.</p><button class="btn btn-primary" onclick="openPath('apply','','${T.programs[0]}')">Talk to a counsellor</button></div>`}

      ${cmp.length>=2?`<div class="od-block"><h2>Compare online colleges</h2><p class="od-sub">Quick side-by-side view. Open a college to see its fees and full details.</p>
      <div class="od-tw"><table class="od-cmp"><thead><tr><th>College</th><th>Location</th><th>Rating</th><th>Type</th><th>Online courses</th></tr></thead><tbody>${cmp.map(c=>`<tr><th scope="row"><a href="/college/${c.id}">${esc(c.name)}</a></th><td>${esc(c.city)}, ${esc(c.state)}</td><td>★ ${c.rating}</td><td>${esc(c.type||'—')}</td><td>${odOnlineCourses(c).length}</td></tr>`).join('')}</tbody></table></div></div>`:''}

      ${progRows.length?`<div class="od-block"><h2>Online programmes available</h2><p class="od-sub">Programmes listed on Exampoll and how many colleges offer each.</p>
      <div class="od-tw"><table class="od-cmp"><thead><tr><th>Programme</th><th>Colleges offering it</th></tr></thead><tbody>${progRows.map(p=>`<tr><th scope="row">${esc(p.n)}</th><td>${p.colleges.size}</td></tr>`).join('')}</tbody></table></div></div>`:''}

      <div class="od-block"><h2>Online degree or campus degree?</h2>
      <div class="od-tw"><table class="od-cmp od-vs"><thead><tr><th>Point</th><th>Online degree</th><th>Campus degree</th></tr></thead><tbody>
        <tr><th scope="row">Study style</th><td>Live and recorded classes, from anywhere</td><td>Classes on campus</td></tr>
        <tr><th scope="row">Flexibility</th><td>High. Suits working people</td><td>Fixed timetable</td></tr>
        <tr><th scope="row">Fees</th><td>Often lower than campus programmes</td><td>Often higher, plus living costs</td></tr>
        <tr><th scope="row">Placements</th><td>Career services and virtual drives. Varies by university</td><td>On-campus drives at many colleges</td></tr>
        <tr><th scope="row">Networking</th><td>Online groups and events</td><td>Classmates, clubs and campus life</td></tr>
        <tr><th scope="row">Recognition</th><td>Valid when UGC-DEB approved for the programme</td><td>Valid when the college and course are approved</td></tr>
      </tbody></table></div></div>

      <div class="od-check">
        <h2>How to choose an online university</h2>
        <ul>
          <li><strong>UGC-DEB approval.</strong> Check that the university is approved to offer online degrees for the programme and year.</li>
          <li><strong>Accreditation.</strong> Look for NAAC grade and the accreditations the university shows on its own site.</li>
          <li><strong>Total fee.</strong> Ask for the full programme fee, not only the first semester.</li>
          <li><strong>Exams and support.</strong> Know whether exams are online or at a centre, and what learning and placement support you get.</li>
          <li><strong>Placement report.</strong> Ask for the latest report for online learners, with companies and roles, before you pay.</li>
          <li><strong>Learning platform.</strong> Ask for a demo of the platform, class timings and recorded lectures.</li>
        </ul>
        <button class="btn btn-outline" onclick="openPath('apply')">Compare online universities with a counsellor</button>
      </div>
      <div class="od-check">
        <h2>Online degree FAQs</h2>
        <div class="faq-list">${OD_FAQ.map(f=>`<details class="faq-item"><summary>${f.q}<span class="chev">⌄</span></summary><p>${f.a}</p></details>`).join('')}</div>
      </div>
      <div class="od-cta"><div><h2>Not sure which online degree to pick?</h2><p>Talk to a counsellor. It is free, and there is no pressure to join any college.</p></div><div class="od-cta-b"><button type="button" class="btn btn-primary btn-lg" onclick="openPath('apply')">Get free counselling</button><a class="btn btn-outline btn-lg" href="${wa}" target="_blank" rel="noopener">WhatsApp us</a></div></div>
    </div>
  </section>`;
}


/* ================= Industry certificates ================= */
function pageCertificates(){
  const C=[['Data Science and AI','Python, statistics and machine learning basics.','📈'],['Digital Marketing','SEO, social media, ads and analytics.','📣'],['Software Development','Coding, web and app development projects.','💻'],['Business Analytics','Excel, SQL and dashboards for business decisions.','📊'],['Finance and Accounting','Accounting tools, taxation basics and financial analysis.','💰'],['Human Resources','Hiring, payroll basics and people management.','🤝'],['Project and Product Management','Planning, agile methods and delivery.','🗂️'],['UI and UX Design','Design thinking, wireframes and prototyping.','🎨']];
  return `
  <section class="section" style="padding-top:36px;">
    <div class="container">
      <div class="cp-hero"><div>
        <span class="kicker">Industry Certificates</span><h1>Learn skills that employers ask for</h1>
        <p>Short, job-focused certificate courses you can add to your degree or use to start a new career. Pick a field and a counsellor will share current options, fees and duration.</p>
        <button class="btn btn-primary btn-lg" onclick="openPath('certificate')">Get course suggestions</button>
      </div></div>
      <h2 class="cp-h">Choose a field</h2>
      <div class="cp-grid">${C.map(c=>`<div class="cp-card"><i>${c[2]}</i><h3>${c[0]}</h3><p>${c[1]}</p><button class="btn btn-outline btn-sm" onclick="openPath('certificate','','${c[0]}')">Get details</button></div>`).join('')}</div>
      <div class="cp-who"><h2>Who is it for?</h2><div class="hp-chips" style="justify-content:flex-start"><span class="cp-pill">College students</span><span class="cp-pill">Fresh graduates</span><span class="cp-pill">Working professionals</span><span class="cp-pill">Career switchers</span></div>
      <p class="hp-sub left">Not sure which field fits you? <a href="/career-counselling" data-nav style="color:var(--purple);font-weight:700;">Start with career counselling</a>.</p></div>
    </div>
  </section>`;
}

/* ================= Career counselling ================= */
function pageCounselling(){
  const S=[
   ['Class 9 to 10','Choosing a stream','Understand yourself before the first big choice.',['Find your interests and strengths','Know what Science, Commerce and Arts lead to','Pick the right stream after Class 10']],
   ['Class 11 to 12','Course and college','Plan the road after school with time to spare.',['Choose a course and college that fit your marks','Plan for entrance exams such as CUET','Understand fees, eligibility and education loans']],
   ['Graduation','Next step after a degree','Decide between jobs, higher study and new skills.',['Compare PG courses, MBA and jobs','Add an industry certificate to your profile','Explore study abroad options']],
   ['MBA and PG','Specialisation and career','Make your postgraduate years count.',['Choose a specialisation with open eyes','Compare colleges and total fees','Plan a career switch or a better role']]
  ];
  return `
  <section class="section" style="padding-top:36px;">
    <div class="container">
      <div class="cp-hero"><div>
        <span class="kicker">Career Counselling</span><h1>Guidance for every stage, from Class 9 to MBA</h1>
        <p>A wrong choice at one stage can cost years. Our counsellors help you see all the options, so you choose with clarity. Free guidance, no pressure to join any college.</p>
        <button class="btn btn-primary btn-lg" onclick="openPath('counselling')">Book free counselling</button>
      </div></div>
      <div class="cc-ladder">${S.map((x,i)=>`<div class="cc-step"><div class="cc-dot">${i+1}</div><div class="cc-card"><span class="cc-tag">${x[0]}</span><h3>${x[1]}</h3><p>${x[2]}</p><ul>${x[3].map(b=>`<li>${b}</li>`).join('')}</ul><button class="btn btn-outline btn-sm" onclick="openPath('counselling','${x[0]}')">Talk about ${x[0]}</button></div></div>`).join('')}</div>
      <div class="cp-who"><h2>How it works</h2>
        <ol class="hp-steps"><li><b>1</b><div><strong>Share your stage and goals</strong><span>Fill a short form. It takes a minute.</span></div></li><li><b>2</b><div><strong>Talk to a counsellor</strong><span>We call you and listen to your questions.</span></div></li><li><b>3</b><div><strong>Get a clear plan</strong><span>Courses, colleges and next steps that fit you.</span></div></li></ol>
      </div>
    </div>
  </section>`;
}

/* ================= BLOGS ================= */
function pageBlogs(){
  const list = State.blogs.filter(b=>b.published);
  return `
  <section class="section" style="padding-top:36px;">
    <div class="container">
      <div class="section-head"><div><span class="kicker">Exampoll Blog</span><h1>Latest articles &amp; guides</h1><p>Admission tips, course comparisons and career guidance from the Exampoll team.</p></div></div>
      <div class="grid-colleges">
      ${list.length? list.map(b=>`
        <div class="ccard">
          <div class="art" style="${b.coverImage?`background:center/cover no-repeat url('${esc(b.coverImage)}');`:`background:${b.coverGradient};`}"><div class="dots"></div>${b.coverImage?'':'<span class="mono-init">📝</span>'}</div>
          <div class="info">
            <h3>${esc(b.title)}</h3>
            <p style="color:var(--slate);font-size:13.5px;margin-top:6px;">${esc((b.excerpt||'').slice(0,110))}${(b.excerpt||'').length>110?'…':''}</p>
          </div>
          <div class="stub">
            <div></div>
            <div class="stub-actions"><a class="btn btn-primary btn-sm" href="/blog/${b.slug}">Read More</a></div>
          </div>
        </div>`).join('') : emptyState('No blog posts yet','Check back soon for admission tips and guides.')}
      </div>
    </div>
  </section>`;
}
function pageBlogPost(slug){
  const b = State.blogs.find(x=>x.slug===slug && x.published);
  if(!b) return `<section class="section"><div class="container">${emptyState('Article not found','This blog post may have been removed.','Browse all articles',"go('/blogs')")}</div></section>`;
  return `
  <section class="section" style="padding-top:32px;">
    <div class="container simple-page">
      ${breadcrumb([{name:'Home',hash:'/'},{name:'Blogs',hash:'/blogs'},{name:b.title}]).html}
      <a href="/blogs" class="link-arrow">← All articles</a>
      <h1 style="margin-top:14px;">${esc(b.title)}</h1>
      <p style="color:var(--slate-light);font-size:13px;margin-top:6px;">By ${esc(b.author||'Exampoll Team')} &nbsp;·&nbsp; ${new Date(b.date).toLocaleDateString('en-IN', {year:'numeric',month:'long',day:'numeric'})}</p>
      ${b.coverImage? `<img src="${esc(b.coverImage)}" alt="${esc(b.title)}" loading="lazy" decoding="async" style="width:100%;max-height:360px;object-fit:cover;border-radius:14px;margin-top:20px;"/>` : `<div style="height:200px;border-radius:14px;margin-top:20px;background:${b.coverGradient};"></div>`}
      <div style="margin-top:20px;color:var(--slate);line-height:1.75;white-space:pre-line;">${esc(b.content)}</div>
      <div class="counsel-banner" style="margin-top:36px;">
        <div><h2>Still confused about your options?</h2><p>Talk to an Exampoll counsellor — free, no pressure.</p></div>
        <div class="right"><button class="btn btn-primary" onclick="openEnquiry(null,null)">Get Free Counselling</button></div>
      </div>
    </div>
  </section>`;
}

/* ================= COURSES ================= */
function pageCourses(){
  return `
  <section class="section" style="padding-top:36px;">
    <div class="container">
      <div class="section-head"><div><span class="kicker">Course Discovery</span><h1>Browse courses</h1><p>Pick a course to see every college on Exampoll offering it.</p></div></div>
      ${(()=>{
        const groups={}; State.catalog.forEach(c=>{ (groups[c.level||'Courses']=groups[c.level||'Courses']||[]).push(c); });
        return Object.keys(groups).map(l=>`<h2 class="hv-cgh">${esc(l)} courses</h2><div class="hv-cpills left">${groups[l].map(c=>{ const n=collegesForCourse(c.id).length; return `<a class="hv-cpill" href="/courses/${esc(c.id)}" data-nav><span class="hv-cpill-i">${hvCourseIcon(c.name)}</span><span>${esc(c.name)}<small>${n} college${n===1?'':'s'}</small></span></a>`; }).join('')}</div>`).join('');
      })()}
    </div>
  </section>`;
}
function pageCourseColleges(courseId){
  const c = State.catalog.find(x=>x.id===courseId);
  if(!c) return `<section class="section"><div class="container">${emptyState('Course not found','This course may have been removed.','Browse all courses',"go('/courses')")}</div></section>`;
  const colleges = collegesForCourse(courseId);
  return `
  <section class="section" style="padding-top:36px;">
    <div class="container">
      <div class="section-head"><div><span class="kicker">${esc(c.level)} · ${esc(c.duration)}</span><h1>${esc(c.name)} Colleges</h1><p>Colleges on Exampoll currently offering ${esc(c.name)}.</p></div>
        <a href="/courses" class="link-arrow">← All courses</a></div>
      ${colleges.length? `
      <div class="admin-table-wrap">
        <table class="admin-table">
          <thead><tr><th>College</th><th>Location</th><th>Fee</th><th>Mode</th><th></th></tr></thead>
          <tbody>
          ${colleges.map(col=>{ const cc = col.courses.find(x=>x.courseId===courseId);
            return `<tr>
              <td><a href="/college/${col.id}" style="font-weight:700;color:var(--ink);">${esc(col.name)}</a></td>
              <td>${esc(col.city)}, ${esc(col.state)}</td>
              <td class="mono">${fmtFee(cc.fee)}</td>
              <td>${esc(cc.mode)}</td>
              <td><button class="btn btn-primary btn-sm" onclick="openEnquiry('${col.id}','${courseId}')">Enquire Now</button></td>
            </tr>`;}).join('')}
          </tbody>
        </table>
      </div>` : emptyState('No colleges listed yet for this course','Our team is onboarding colleges for this programme — check back soon or ask a counsellor.','Talk to a counsellor',"openEnquiry(null,'"+courseId+"')")}
    </div>
  </section>`;
}

/* ================= SIMPLE PAGES ================= */
function pageSimple(title, html){
  return `<section class="section"><div class="container simple-page"><h1>${esc(title)}</h1>${html}</div></section>`;
}
/* ================= FAQs ================= */
const FAQ_LIST = [
  { q:'What is Exampoll?', a:'Exampoll helps students find and choose the right course, college and career path — for free.' },
  { q:'Can I compare colleges and courses?', a:'Yes. Shortlist colleges or courses and compare fees, ratings and other key factors side by side before you decide.' },
  { q:'Can Exampoll help me choose the right college?', a:'Yes. Our counsellors give guidance based on your profile, goals and preferences — not on which college pays the most.' },
  { q:'Can Exampoll help me study abroad?', a:'Yes. Explore countries, universities and courses for studying abroad, along with visa and intake guidance.' },
  { q:'Are online degrees valid?', a:'We help you check a university\u2019s recognition, accreditation and degree validity before you choose an online programme.' },
  { q:'Will an online degree help me get a job?', a:'We help you understand a degree\u2019s recognition, career scope and job eligibility before you enrol, so there are no surprises later.' },
  { q:'Can I get career counselling?', a:'Yes. Get free, one-on-one guidance to choose the right course, college and career path.' },
  { q:'Can Exampoll help with CV preparation?', a:'Yes. Get help creating a professional CV for college, job or study-abroad applications.' },
  { q:'Is Exampoll free to use?', a:'Yes. Browsing colleges, comparing courses and getting counselling on Exampoll is completely free for students.' },
  { q:'How do I contact a counsellor?', a:'Tap "Get Free Counselling" or "Exampoll AI" anywhere on the site, share a few details, and a counsellor will reach out to you.' },
  { q:'Does Exampoll take commission from colleges, and does that affect rankings?', a:'No. Exampoll does not let payment influence rankings or recommendations — see our "Our Promise" page for more.' },
  { q:'Can I apply for admission directly through Exampoll?', a:'Our counsellors guide you through the entire admission process with the college, end to end — you\u2019re never left to figure it out alone.' },
  { q:'Is my personal data safe?', a:'Yes. Your information is handled securely and used only to provide relevant guidance and services.' },
  { q:'Why choose Exampoll?', a:'Compare. Shortlist. Get guidance. Make better career decisions — all in one place.' }
];
function faqJsonLd(){
  return { "@context":"https://schema.org", "@type":"FAQPage",
    "mainEntity": FAQ_LIST.map(f=>({ "@type":"Question", "name":f.q, "acceptedAnswer":{ "@type":"Answer", "text":f.a } })) };
}
function pageFAQs(){
  return `
  <section class="section" style="padding-top:36px;">
    <div class="container simple-page">
      <div class="section-head"><div><span class="kicker">FAQs</span><h1>Frequently Asked Questions</h1><p>Short answers to what students usually ask before using Exampoll.</p></div></div>
      <div class="faq-list">
        ${FAQ_LIST.map((f,i)=>`
        <details class="faq-item" ${i===0?'open':''}>
          <summary>${esc(f.q)}<span class="chev">⌄</span></summary>
          <p>${esc(f.a)}</p>
        </details>`).join('')}
      </div>
      <div class="counsel-banner" style="margin-top:36px;">
        <div><h2>Still have a question?</h2><p>Talk to an Exampoll counsellor — free, no pressure.</p></div>
        <div class="right"><button class="btn btn-primary" onclick="openEnquiry(null,null)">Get Free Counselling</button></div>
      </div>
    </div>
  </section>`;
}

function pageOurPromise(){
  return `
  <section class="section" style="padding-top:44px;">
    <div class="container" style="max-width:880px;">
      <span class="kicker">Our Promise</span>
      <h1 style="font-size:36px;margin-bottom:14px;">Why Exampoll is built differently</h1>
      <p style="color:var(--slate);font-size:15.5px;max-width:640px;line-height:1.7;margin-bottom:8px;">Most education "consultants" earn a 10–15% commission from the colleges they push you toward — which quietly shapes the advice you get. We built Exampoll to work the other way around.</p>
    </div>
  </section>

  <section class="section" style="padding-top:0;">
    <div class="container" style="max-width:880px;">
      <div class="cat-grid">
        <div class="cat-card" style="cursor:default;">
          <div class="ic">🤝</div>
          <h3>Zero commission bias</h3>
          <p>We don't take money from colleges to rank or recommend them. Every listing — fees, courses, ratings — is shown the same way, whether that college advertises with us or not.</p>
        </div>
        <div class="cat-card" style="cursor:default;">
          <div class="ic">⚡</div>
          <h3>AI-fast, human when it counts</h3>
          <p>Search, compare and shortlist instantly — no waiting days for a callback. When a decision actually needs a real person (fees negotiation, visa, tricky eligibility), a counsellor steps in — free of cost.</p>
        </div>
        <div class="cat-card" style="cursor:default;">
          <div class="ic">🔍</div>
          <h3>Radical fee transparency</h3>
          <p>Every college on Exampoll shows its actual starting fee upfront. No "contact us for pricing," no surprise charges revealed only after you've committed.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section" style="padding-top:0;">
    <div class="container" style="max-width:880px;">
      <div class="card-plain" style="padding:32px;">
        <h3 style="font-size:19px;margin-bottom:10px;">What this means for you, practically</h3>
        <ul style="margin:0;padding-left:20px;color:var(--slate);font-size:14.5px;line-height:1.9;">
          <li>You can trust that a college showing up first is there because it fits your search — not because it paid to be there.</li>
          <li>You'll never be pushed toward a college just to close a deal faster.</li>
          <li>If we ever run sponsored listings, they'll be clearly labelled "Sponsored" — never disguised as a recommendation.</li>
        </ul>
      </div>
    </div>
  </section>

  <section class="section" style="padding-top:0;padding-bottom:64px;">
    <div class="container" style="max-width:880px;">
      <div class="counsel-banner">
        <div>
          <h2>Still deciding? Talk to a real counsellor.</h2>
          <p>Free, unbiased guidance — no commission, no pressure.</p>
        </div>
        <div class="right"><button class="btn btn-primary" onclick="openEnquiry(null,null)">Get Free Counselling</button></div>
      </div>
    </div>
  </section>`;
}
/* ================= EDUCATION LOAN ================= */
const LOAN_CFG = {
  india:  { amount:800000,  min:100000, max:5000000,  step:50000,  rate:9.5,  years:10, mor:3 },
  abroad: { amount:3000000, min:500000, max:15000000, step:100000, rate:10.5, years:12, mor:2 }
};
let LOAN = { tab:'india', amount:LOAN_CFG.india.amount, rate:LOAN_CFG.india.rate, years:LOAN_CFG.india.years, mor:LOAN_CFG.india.mor };
const LOAN_FAQ = [
  { q:"Who can apply for an education loan?", a:"Students who have secured or are planning admission to a recognised institution in India or abroad can apply. Most lenders also require a co-applicant, usually a parent or guardian." },
  { q:"Is collateral required?", a:"It depends on the lender and the loan amount. Some lenders offer collateral-free loans up to a limit, while larger amounts usually need collateral. A counsellor can help you understand the options for your case." },
  { q:"Which documents do I need?", a:"Only the essentials: admission or offer letter, fee details, KYC and academic records for the student, and KYC plus income proof for the co-applicant. Some lenders may ask for extra papers, and we tell you upfront." },
  { q:"Will I get repeated calls and messages?", a:"No. Your details are used only for your loan enquiry, and you get a single point of contact who reaches out about your application - not a stream of calls and messages." },
  { q:"What is a moratorium period?", a:"It is the period during your course (plus a short grace period) when you usually do not need to pay full EMIs. Interest may still accrue during this time, which is why our calculator lets you include it." },
  { q:"Is the EMI shown here exact?", a:"It is an indicative estimate based on the amount, rate and tenure you choose. The actual EMI depends on the lender's approved rate, fees and repayment schedule." },
  { q:"Can I claim tax benefits on an education loan?", a:"In India, interest paid on an education loan may be eligible for a deduction under Section 80E of the Income Tax Act. Please check the current rules with a tax advisor." }
];
const LN_ICO = {
  check:'<circle cx="12" cy="12" r="10"/><path d="M8 12l3 3 5-5"/>',
  doc:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8"/>',
  shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',
  bank:'<path d="M3 21h18M5 21V10M9 21V10M15 21V10M19 21V10M2 10l10-7 10 7"/>',
  globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
  cap:'<path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>'
};
function lnIco(name,size){ const s=size||20; return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LN_ICO[name]}</svg>`; }
function fmtINR(n){ return '\u20B9' + Math.round(n).toLocaleString('en-IN'); }
function loanCalc(){
  const P = LOAN.amount, r = LOAN.rate/12/100, n = LOAN.years*12;
  const principal = P + P*(LOAN.rate/100)*LOAN.mor; // simple interest accrued during moratorium
  const emi = r===0 ? principal/n : principal*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);
  const total = emi*n;
  return { emi, total, interest: total-P };
}
function updateLoanCalc(){
  const c = loanCalc();
  const set = (id,t)=>{ const e=document.getElementById(id); if(e) e.textContent=t; };
  set('ln-v-amount', fmtINR(LOAN.amount)); set('ln-v-rate', LOAN.rate.toFixed(1)+'%');
  set('ln-v-years', LOAN.years+' yrs'); set('ln-v-mor', LOAN.mor ? LOAN.mor+' yrs' : 'None');
  set('ln-emi', fmtINR(c.emi)); set('ln-principal', fmtINR(LOAN.amount));
  set('ln-interest', fmtINR(c.interest)); set('ln-total', fmtINR(c.total));
  const d = document.getElementById('ln-donut');
  if(d){ const p = Math.round(LOAN.amount/c.total*100); d.style.background = 'conic-gradient(var(--purple) 0 '+p+'%, #D9C4EE '+p+'% 100%)'; }
}
function loanInput(k,v){ LOAN[k] = +v; updateLoanCalc(); }
function setLoanTab(t){ const c = LOAN_CFG[t]; LOAN = { tab:t, amount:c.amount, rate:c.rate, years:c.years, mor:c.mor }; render(); }
function loanFaqJsonLd(){ return { "@type":"FAQPage", "mainEntity": LOAN_FAQ.slice(0,3).map(f=>({ "@type":"Question", "name":f.q, "acceptedAnswer":{ "@type":"Answer", "text":f.a } })) }; }
function pageLoan(){
  const t = LOAN.tab, cfg = LOAN_CFG[t], c = loanCalc();
  const abroad = t==='abroad';
  const covers = abroad
    ? [['globe','Tuition fees for the full course'],['bank','Living and accommodation'],['globe','Travel and airfare'],['shield','Health insurance and visa costs'],['doc','Books, laptop and study equipment']]
    : [['cap','Tuition and course fees'],['bank','Hostel and accommodation'],['doc','Books, laptop and study material'],['shield','Exam, library and lab fees'],['check','Other institution-required costs']];
  const studentDocs = abroad
    ? ['Admission or offer letter from the university','Passport and photographs','Academic records and test scores (as applicable)','Estimated cost of attendance and fee details','Aadhaar and PAN']
    : ['Admission letter or offer from the institution','Fee structure or fee schedule','Class 10, 12 and graduation marksheets (as applicable)','Aadhaar and PAN','Passport-size photographs'];
  const coDocs = ['Aadhaar and PAN (KYC)','Income proof: salary slips or ITR','Recent bank statements','Address proof'];
  const steps = [
    ['Share basic details','Tell us the course, country and amount you need.'],
    ['Compare options','We help you look at lenders that may suit your course and profile.'],
    ['Prepare documents','You get a checklist of what the lender is likely to ask for.'],
    ['Sanction and disbursal','The lender decides approval. Fees are usually paid to the institution.']
  ];
  const card = ([ic,txt])=>`<div class="ln-card"><div class="ln-ic">${lnIco(ic)}</div><span>${txt}</span></div>`;
  return `
  <section class="ln-hero2">
    <div class="container">
      <span class="ln-badge">Education loan guidance</span>
      <h1>Plan your education loan, step by step</h1>
      <p class="ln-sub">Estimate your EMI, see what your loan may cover and get free guidance before you apply. Approval, interest rate and fees are decided by the lender.</p>
      <div class="ln-tabs" role="tablist" style="margin-left:auto;margin-right:auto;display:flex;width:max-content;max-width:100%;">
        <button class="ln-tab ${!abroad?'on':''}" onclick="setLoanTab('india')" role="tab" aria-selected="${!abroad}">${lnIco('cap',16)} Study in India</button>
        <button class="ln-tab ${abroad?'on':''}" onclick="setLoanTab('abroad')" role="tab" aria-selected="${abroad}">${lnIco('globe',16)} Study Abroad</button>
      </div>
      <div class="ln-cta-row">
        <button class="ln-cta-main" onclick="openEnquiry(null,null)">Check my eligibility</button>
        <button class="ln-cta-ghost" onclick="document.getElementById('ln-calc').scrollIntoView({behavior:'smooth'})">Calculate my EMI</button>
      </div>
      <ul class="ln-chips">
        <li>${lnIco('shield',18)}<span>Your details stay private</span></li>
        <li>${lnIco('cap',18)}<span>Free guidance from a counsellor</span></li>
        <li>${lnIco('bank',18)}<span>Compare several lenders</span></li>
      </ul>
    </div>
  </section>

  <section class="section" style="padding-top:44px;padding-bottom:12px;">
    <div class="container">
      <h2 style="font-size:24px;margin-bottom:6px;">What a loan may cover</h2>
      <p style="color:var(--slate);font-size:14.5px;margin-bottom:18px;">Costs covered depend on the lender's policy and approval.</p>
      <div class="ln-cards">${covers.map(card).join('')}</div>
    </div>
  </section>

  <section class="section" style="padding-top:28px;padding-bottom:12px;" id="ln-calc">
    <div class="container">
      <h2 style="font-size:24px;margin-bottom:6px;">Estimate your EMI</h2>
      <p style="color:var(--slate);font-size:14.5px;margin-bottom:18px;">Move the sliders to see an estimated monthly EMI for ${abroad?'a study-abroad':'an India'} loan.</p>
      <div class="ln-calc">
        <div>
          <div class="ln-row"><div class="top"><span>Loan amount</span><b id="ln-v-amount">${fmtINR(LOAN.amount)}</b></div>
            <input type="range" min="${cfg.min}" max="${cfg.max}" step="${cfg.step}" value="${LOAN.amount}" oninput="loanInput('amount',this.value)" aria-label="Loan amount"></div>
          <div class="ln-row"><div class="top"><span>Interest rate (p.a.)</span><b id="ln-v-rate">${LOAN.rate.toFixed(1)}%</b></div>
            <input type="range" min="7" max="16" step="0.1" value="${LOAN.rate}" oninput="loanInput('rate',this.value)" aria-label="Interest rate"></div>
          <div class="ln-row"><div class="top"><span>Repayment tenure</span><b id="ln-v-years">${LOAN.years} yrs</b></div>
            <input type="range" min="1" max="15" step="1" value="${LOAN.years}" oninput="loanInput('years',this.value)" aria-label="Repayment tenure"></div>
          <div class="ln-row" style="margin-bottom:0;"><div class="top"><span>Moratorium (course period)</span><b id="ln-v-mor">${LOAN.mor ? LOAN.mor+' yrs' : 'None'}</b></div>
            <input type="range" min="0" max="5" step="1" value="${LOAN.mor}" oninput="loanInput('mor',this.value)" aria-label="Moratorium period"></div>
        </div>
        <div class="ln-result">
          <div><div class="ln-emi-lbl">Estimated monthly EMI</div><div class="ln-emi" id="ln-emi">${fmtINR(c.emi)}</div></div>
          <div class="ln-donut" id="ln-donut" style="background:conic-gradient(var(--purple) 0 ${Math.round(LOAN.amount/c.total*100)}%, #D9C4EE ${Math.round(LOAN.amount/c.total*100)}% 100%);"></div>
          <div>
            <div class="ln-line"><span><i style="background:var(--purple)"></i>Principal</span><b id="ln-principal">${fmtINR(LOAN.amount)}</b></div>
            <div class="ln-line"><span><i style="background:#D9C4EE"></i>Total interest</span><b id="ln-interest">${fmtINR(c.interest)}</b></div>
            <div class="ln-line"><span>Total payable</span><b id="ln-total">${fmtINR(c.total)}</b></div>
          </div>
          <button class="btn btn-primary btn-block" onclick="openEnquiry(null,null)">Get this loan checked</button>
        </div>
      </div>
      <p class="ln-note">Indicative estimate only. Interest during the moratorium is assumed as simple interest and added to the principal. Actual rate, fees and EMI are decided by the lender.</p>
    </div>
  </section>

  <section class="section" style="padding-top:36px;padding-bottom:12px;">
    <div class="container">
      <h2 style="font-size:24px;margin-bottom:6px;">How it works</h2>
      <ol class="ln-steps">${steps.map(([h,d])=>`<li><b>${h}</b><span>${d}</span></li>`).join('')}</ol>
    </div>
  </section>

  <section class="section" style="padding-top:36px;padding-bottom:12px;">
    <div class="container">
      <h2 style="font-size:24px;margin-bottom:6px;">Documents you may need</h2>
      <p style="color:var(--slate);font-size:14.5px;margin-bottom:18px;">Lenders may ask for different documents. This is a general checklist.</p>
      <div class="ln-docs">
        <div><h3>Student</h3><ul>${studentDocs.map(d=>`<li>${d}</li>`).join('')}</ul></div>
        <div><h3>Co-applicant</h3><ul>${coDocs.map(d=>`<li>${d}</li>`).join('')}</ul></div>
      </div>
    </div>
  </section>

  <section class="section" style="padding-top:28px;padding-bottom:12px;">
    <div class="container" style="max-width:880px;">
      <h2 style="font-size:24px;margin-bottom:16px;">FAQs</h2>
      ${LOAN_FAQ.slice(0,3).map(f=>`<details class="ln-faq"><summary>${f.q}</summary><p>${f.a}</p></details>`).join('')}
    </div>
  </section>

  <section class="section ln-page-pad" style="padding-top:8px;padding-bottom:64px;">
    <div class="container">
      <p class="ln-note" style="margin-bottom:18px;">Exampoll is an education information platform and not a lender. Loan approval, interest rates, fees and terms are decided solely by the respective bank or financial institution.</p>
      <div class="counsel-banner">
        <div><h2>Want help with your education loan?</h2><p>Share a few details and a counsellor will guide you. Free.</p></div>
        <div class="right"><button class="btn btn-primary" onclick="openEnquiry(null,null)">Check my eligibility</button></div>
      </div>
    </div>
  </section>

  <div class="ln-sticky"><button onclick="openEnquiry(null,null)">Check my eligibility</button></div>`;
}

function pageAbout(){
  const explore = ['Colleges and universities in India','Undergraduate and postgraduate courses','Admission opportunities','Career-oriented programmes','Professional and emerging courses','Online and distance education','College and course information','Career and education insights',"Important developments in India's education ecosystem"];
  const coverage = ['Management','Engineering','Law','Computer Applications','Hotel Management','Aviation','Commerce','Emerging technology','Professional programmes','Online and distance education','Other career-oriented fields'];
  const questions = ['Why is a particular Indian city becoming an industrial hub?','Which regions are attracting new businesses and investment?','How are emerging industries creating new career opportunities?','How is technology changing education and employment?',"Which sectors could create opportunities for India's next generation?"];
  const contentPillars = [
    ['Education & Admissions','College updates, courses, admission information and higher education opportunities.'],
    ['Careers & Skills','Career pathways, emerging fields and changing skill requirements.'],
    ['India & Opportunities','Cities, industries, businesses, infrastructure and emerging economic opportunities.'],
    ['Explainers','Complex topics explained in simple language so students and readers understand what is happening and why it matters.']
  ];
  const approach = [
    ['🧩','Simple','Information should be easy to understand without unnecessary complexity.'],
    ['🎯','Useful','Content should answer real questions students, parents and young professionals have.'],
    ['📊','Research-Oriented','We aim to use credible sources, publicly available information and relevant data wherever appropriate.'],
    ['🎓','Student-Focused','Our content is created with the needs of students and education seekers in mind.'],
    ['🚀','Future-Focused','We look at emerging courses, industries, technologies and opportunities that could shape the future.']
  ];
  const ecosystem = ['College discovery','University discovery','Course discovery','Admission opportunities','Career information','Student resources','Education services','Research-driven content','Industry and opportunity insights'];
  return `
  <section class="section" style="padding-top:44px;padding-bottom:0;">
    <div class="container" style="max-width:880px;">
      <span class="kicker">About Exampoll</span>
      <h1 style="font-size:34px;margin-bottom:6px;">Explore Education. Discover Opportunities. Understand India.</h1>
      <p style="color:var(--ink);font-size:16.5px;max-width:700px;line-height:1.75;font-weight:700;margin-bottom:10px;">Exampoll is an education and opportunity platform in India that helps students discover colleges, universities, courses, admissions, careers and emerging opportunities.</p>
      <p style="color:var(--slate);font-size:15px;max-width:700px;line-height:1.75;margin-bottom:6px;">Choosing a college or career is one of the most important decisions a student makes. But with thousands of colleges, universities, courses and career options available across India, finding reliable and easy-to-understand information can be difficult. <b style="color:var(--ink);">Exampoll was created to make that journey simpler.</b></p>
      <p style="color:var(--slate);font-size:15px;max-width:700px;line-height:1.75;">We bring education information, higher education opportunities, career insights and informative stories about India's changing education, business, industries and cities together in one place. Our goal is simple: help people explore their options, understand them better and make informed decisions.</p>
    </div>
  </section>

  <section class="section" style="padding-top:28px;">
    <div class="container" style="max-width:880px;">
      <h2 style="font-size:22px;margin-bottom:6px;">What is Exampoll?</h2>
      <p style="color:var(--slate);font-size:14.5px;margin-bottom:16px;">Exampoll is a student-focused education platform designed for students, parents and young professionals exploring education and career opportunities in India. Through Exampoll, users can explore:</p>
      <div class="card-plain" style="padding:28px 32px;">
        <ul style="margin:0;padding-left:20px;color:var(--slate);font-size:14.5px;line-height:1.95;columns:2;column-gap:32px;">
          ${explore.map(d=>`<li style="break-inside:avoid;">${d}</li>`).join('')}
        </ul>
      </div>
    </div>
  </section>

  <section class="section" style="padding-top:8px;">
    <div class="container" style="max-width:880px;">
      <h2 style="font-size:22px;margin-bottom:6px;">Discover colleges and universities</h2>
      <p style="color:var(--slate);font-size:14.5px;line-height:1.8;max-width:700px;">Finding the right college is often the first step toward building a career. Exampoll helps students explore different colleges and universities and understand the courses and opportunities they offer. Students can research institutions based on their interests, courses and career goals — whether looking for an undergraduate programme after Class 12 or exploring postgraduate and professional education.</p>
    </div>
  </section>

  <section class="section" style="padding-top:8px;">
    <div class="container" style="max-width:880px;">
      <h2 style="font-size:22px;margin-bottom:6px;">Explore courses and career opportunities</h2>
      <p style="color:var(--slate);font-size:14.5px;margin-bottom:14px;max-width:700px;">Choosing a course is not only about getting admission. Students also want to know what they can do after a course, which careers it can lead to, where opportunities are growing, and which skills will be valuable in the future. Our coverage includes:</p>
      <div class="tags-wrap" style="display:flex;flex-wrap:wrap;gap:10px;">
        ${coverage.map(p=>`<span class="course-chip">${p}</span>`).join('')}
      </div>
    </div>
  </section>

  <section class="section" style="padding-top:28px;">
    <div class="container" style="max-width:880px;">
      <h2 style="font-size:22px;margin-bottom:6px;">More than an education portal</h2>
      <p style="color:var(--slate);font-size:14.5px;line-height:1.8;max-width:700px;margin-bottom:16px;">Education does not exist separately from the world around it — the growth of a city can create new jobs, a new industry can create new careers, and technology can change the skills employers need. That's why Exampoll also explores India's cities, industries, businesses, economy and education ecosystem, asking questions such as:</p>
      <div class="cat-grid">
        ${questions.map(q=>`<div class="cat-card" style="cursor:default;"><p style="margin:0;color:var(--ink);font-size:14.5px;font-weight:600;line-height:1.6;">${q}</p></div>`).join('')}
      </div>
    </div>
  </section>

  <section class="section" style="padding-top:8px;">
    <div class="container" style="max-width:880px;">
      <h2 style="font-size:22px;margin-bottom:14px;">What Exampoll offers</h2>
      <div class="card-plain" style="padding:22px 28px;line-height:1.8;font-size:15px;">
        <p style="margin:0 0 10px;">Exampoll is free for students. Searching colleges and talking to a counsellor cost nothing. We help students with college admissions, and we run a few paid skill courses.</p>
        <ul style="margin:0;padding-left:20px;">
          <li><a href="/colleges" data-nav>Colleges</a>: search and compare colleges across India.</li>
          <li><a href="/online-degrees" data-nav>Online degrees</a>: UGC-recognised online programmes.</li>
          <li><a href="/study-abroad" data-nav>Study abroad</a>: universities by country, with free counselling.</li>
          <li><a href="/cuet" data-native>CUET 2027</a>: free notes, mock tests and colleges that accept CUET.</li>
          <li><a href="/exams" data-native>Entrance exams</a>: exam pattern and college choices for NEET PG, NEET UG, IPMAT, CLAT and more.</li>
          <li><a href="/ielts-preparation" data-native>IELTS preparation</a>: exam format, band scores and course details.</li>
          <li><a href="/job-ready-programs" data-native>Job Ready programmes</a>: AI, coding, data and marketing courses with an Exampoll certificate.</li>
        </ul>
      </div>
    </div>
  </section>

  <section class="section" style="padding-top:8px;">
    <div class="container" style="max-width:880px;">
      <h2 style="font-size:22px;margin-bottom:14px;">Founder</h2>
      <div class="card-plain" style="padding:22px 28px;line-height:1.8;font-size:15px;">
        <p style="margin:0;">Exampoll was founded by <strong>Ashish Arya</strong>. Questions or feedback: <a href="mailto:ask@exampoll.online">ask@exampoll.online</a> or <a href="mailto:ashish@exampoll.co">ashish@exampoll.co</a>. You can also <a href="https://wa.me/919950389803?text=Hello%20Exampoll" target="_blank" rel="noopener">message us on WhatsApp</a>.</p>
      </div>
    </div>
  </section>

  <section class="section" style="padding-top:8px;">
    <div class="container" style="max-width:880px;">
      <h2 style="font-size:22px;margin-bottom:14px;">Exampoll for students</h2>
      <div class="card-plain" style="padding:24px 28px;display:flex;flex-wrap:wrap;align-items:center;gap:10px;font-weight:700;color:var(--purple);font-size:15px;">
        <span>Discover</span><span style="color:var(--slate-light);">→</span><span>Research</span><span style="color:var(--slate-light);">→</span><span>Compare</span><span style="color:var(--slate-light);">→</span><span>Understand</span><span style="color:var(--slate-light);">→</span><span>Decide</span>
      </div>
      <p style="color:var(--slate);font-size:14.5px;margin-top:14px;max-width:700px;">Instead of looking at education as simply an admission process, we encourage students to understand the relationship between education, skills, careers and opportunities.</p>
    </div>
  </section>

  <section class="section" style="padding-top:8px;">
    <div class="container" style="max-width:880px;">
      <h2 style="font-size:22px;margin-bottom:18px;">Our content</h2>
      <div class="cat-grid">
        ${contentPillars.map(([t,d])=>`<div class="cat-card" style="cursor:default;"><h3>${t}</h3><p>${d}</p></div>`).join('')}
      </div>
      <p style="color:var(--slate);font-size:14.5px;margin-top:16px;">Our objective is not simply to tell people <b style="color:var(--ink);">what happened</b> — we want to help them understand <b style="color:var(--ink);">why it matters.</b></p>
    </div>
  </section>

  <section class="section" style="padding-top:8px;">
    <div class="container" style="max-width:880px;">
      <h2 style="font-size:22px;margin-bottom:18px;">Our approach to information</h2>
      <div class="cat-grid">
        ${approach.map(([ic,t,d])=>`<div class="cat-card" style="cursor:default;"><div class="ic">${ic}</div><h3>${t}</h3><p>${d}</p></div>`).join('')}
      </div>
    </div>
  </section>

  <section class="section" style="padding-top:8px;">
    <div class="container" style="max-width:880px;">
      <div class="counsel-banner" style="background:var(--ink);color:#fff;flex-direction:column;align-items:flex-start;gap:16px;">
        <div>
          <h2 style="color:#fff;">Our vision</h2>
          <p style="color:#C9C7DA;max-width:640px;">To build a trusted digital platform where students can discover not only where to study, but also what to study, why it matters and where the opportunities are going — a useful starting point for anyone exploring education and career opportunities in India.</p>
        </div>
        <div class="tags-wrap" style="display:flex;flex-wrap:wrap;gap:10px;">
          ${ecosystem.map(e=>`<span class="course-chip" style="background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.18);color:#fff;">${e}</span>`).join('')}
        </div>
      </div>
    </div>
  </section>

  <section class="section" style="padding-top:8px;">
    <div class="container" style="max-width:880px;">
      <h2 style="font-size:22px;margin-bottom:6px;">Building for India's next generation</h2>
      <p style="color:var(--slate);font-size:14.5px;line-height:1.8;max-width:700px;">India has one of the world's largest and youngest populations, creating enormous opportunities in education, skills, technology, entrepreneurship and employment. But opportunity becomes meaningful only when people can discover and understand it. <b style="color:var(--ink);">Exampoll wants to help bridge that information gap</b> — from a student searching for a college to a young professional exploring a new career.</p>
    </div>
  </section>

  <section class="section" style="padding-top:8px;">
    <div class="container" style="max-width:880px;">
      <h2 style="font-size:22px;margin-bottom:14px;">Our promise</h2>
      <div class="card-plain" style="padding:32px;">
        <p style="margin:0;color:var(--ink);font-size:15.5px;line-height:2;font-weight:600;">Clear enough for a student.<br>Useful enough for a parent.<br>Relevant enough for a professional.<br>Interesting enough for anyone who wants to understand India's opportunities.</p>
      </div>
      <p style="color:var(--slate);font-size:14.5px;margin-top:16px;">We believe better decisions begin with better information.</p>
      <p style="color:var(--ink);font-size:17px;font-weight:700;margin-top:20px;">Exampoll — Explore. Understand. Choose.<br><span style="color:var(--slate);font-weight:600;font-size:14.5px;">Discover colleges. Explore courses. Understand careers. Discover opportunities.</span></p>
    </div>
  </section>

  <section class="section" style="padding-top:0;padding-bottom:64px;">
    <div class="container" style="max-width:880px;">
      <div class="counsel-banner">
        <div>
          <h2>Still deciding? Talk to a real counsellor.</h2>
          <p>Free, unbiased guidance — no commission, no pressure.</p>
        </div>
        <div class="right"><button class="btn btn-primary" onclick="openEnquiry(null,null)">Get Free Counselling</button></div>
      </div>
    </div>
  </section>`;
}
function aboutCopy(){
  return `<p>Exampoll's main job is helping you search and compare colleges — in India or abroad. Browse by location, course and fee, all in one place.</p>
  <p>If you get stuck anywhere in the process — shortlisting, eligibility, fees, or the application itself — we also offer free counselling to guide you through it.</p>
  <p>We don't own or run the colleges listed here — we help you compare them and, if needed, put you in touch with the right people to take the next step.</p>`;
}
function contactCopy(){
  return `<p>Searching for a college and not sure where to start? Search our listings first. Still stuck on a college, course or application? Send us an enquiry and a counsellor will get back to you — free of cost.</p>
  <button class="btn btn-primary" onclick="openEnquiry(null,null)">Get Free Counselling</button>
  <div style="margin-top:24px;display:flex;flex-direction:column;gap:6px;">
    <span>✉️ <a href="mailto:ask@exampoll.online" style="color:var(--purple);font-weight:700;">ask@exampoll.online</a></span>
    <span>✉️ <a href="mailto:ashish@exampoll.co" style="color:var(--purple);font-weight:700;">ashish@exampoll.co</a></span>
    <span>📍 <span style="color:var(--ink);">Udhyog Vihar Phase 5, Gurugram, Haryana</span></span>
  </div>`;
}
function privacyCopy(){
  return `<p>Exampoll collects the details you submit through enquiry forms — your name, contact information and course preferences — solely to connect you with an admission counsellor. We do not sell your information to third parties.</p>`;
}
function termsCopy(){
  return `<p>By using Exampoll you agree that the college and course information shown is for discovery purposes and should be confirmed directly with the institution or an Exampoll counsellor before making admission decisions.</p>`;
}

/* ================= ENQUIRY MODAL ================= */
function openEnquiry(collegeId, courseId){
  State.enquiryCtx = { collegeId, courseId, submitted:false };
  renderModal();
}
function closeEnquiry(){ State.enquiryCtx = null; document.getElementById('modal-root').innerHTML=''; }

/* ================= Exampoll AI — Course Finder Quiz ================= */
const quizSteps = [
  { key:'subject', type:'chips', q:()=>'Which field interests you most?',
    opts:[
      {label:'Engineering & Technology', val:'science'},
      {label:'Management & Business', val:'business'},
      {label:'Commerce & Economics', val:'commerce'},
      {label:'Arts, Media & Humanities', val:'arts'},
      {label:'Not decided yet', val:''}
    ]},
  { key:'level', type:'chips', q:()=>'What level do you want to study?',
    opts:[
      {label:'Undergraduate (after 12th)', val:'UG'},
      {label:'Postgraduate (after graduation)', val:'PG'},
      {label:'Not decided yet', val:''}
    ]},
  { key:'where', type:'chips', q:()=>'Where do you want to study?',
    opts:[
      {label:'Campus in India', val:'india'},
      {label:'Online, from home', val:'online'},
      {label:'Abroad', val:'abroad'}
    ]},
  { key:'country', type:'chips', showIf:a=>a.where==='abroad', q:()=>'Which country interests you most?',
    opts:[
      {label:'Canada', val:'Canada'},{label:'USA', val:'USA'},{label:'UK', val:'UK'},
      {label:'Australia', val:'Australia'},{label:'Germany', val:'Germany'},{label:'Not decided yet', val:''}
    ]},
  { key:'fee', type:'chips', showIf:a=>a.where!=='abroad', q:()=>'What is your yearly fee budget?',
    opts:[
      {label:'Under ₹1 Lakh', val:'u1'},{label:'₹1L – ₹3L', val:'1-3'},
      {label:'₹3L – ₹6L', val:'3-6'},{label:'Not decided yet', val:''}
    ]}
];
function visibleQuizSteps(answers){ return quizSteps.filter(s=> !s.showIf || s.showIf(answers)); }

function openQuiz(){
  State.quizCtx = { step:0, answers:{}, entry:true };
  document.getElementById('modal-root').innerHTML = quizModalHTML();
}
function closeQuiz(){ State.quizCtx = null; document.getElementById('modal-root').innerHTML = ''; }
// Entry screen: three direct paths, or start the 7-question quiz.
function quizEntryHTML(){
  return `<div style="text-align:center;">
    <div class="ai-badge">✨ Exampoll AI</div>
    <h3 style="font-size:20px;margin:12px 0 6px;">What are you looking for?</h3>
    <p style="color:var(--slate);font-size:13.5px;margin:0 0 18px;">Open a page directly, or answer 4 quick questions to get matching colleges.</p>
    <div class="entry-grid">
      <button class="entry-card" onclick="quizGo('/colleges')"><span class="ei">🎓</span><b>After Class 12th</b><small>Colleges and courses</small></button>
      <button class="entry-card" onclick="quizGo('/online-degrees')"><span class="ei">💻</span><b>Online Degree</b><small>Study from home</small></button>
      <button class="entry-card" onclick="quizGo('/study-abroad')"><span class="ei">🌍</span><b>Abroad</b><small>Study abroad options</small></button>
      <button class="entry-card" onclick="quizGo('/cuet')"><span class="ei">📝</span><b>CUET 2027</b><small>Mock tests, syllabus, colleges</small></button>
    </div>
    <button class="btn btn-primary btn-block" style="margin-top:18px;" onclick="startQuiz()">Find my matching colleges →</button>
    <button onclick="closeQuiz()" style="width:100%;text-align:center;padding:8px;border:none;background:none;color:var(--slate-light);font-size:12.5px;cursor:pointer;font-family:inherit;margin-top:6px;">Cancel</button>
  </div>`;
}
function quizGo(path){ closeQuiz(); go(path); window.scrollTo(0,0); }
function startQuiz(){
  State.quizCtx.entry = false;
  document.getElementById('modal-root').innerHTML = quizModalHTML();
}
function quizModalHTML(){
  const inEntry = State.quizCtx && State.quizCtx.entry;
  return `<div class="modal-overlay" onclick="if(event.target===this) closeQuiz()"><div class="modal ai-modal" style="padding:26px 24px;">${inEntry ? quizEntryHTML() : quizStepHTML()}</div></div>`;
}
function quizStepHTML(){
  const ctx = State.quizCtx;
  const steps = visibleQuizSteps(ctx.answers);
  const s = steps[ctx.step];
  let bars = '';
  for(let i=0;i<steps.length;i++){
    bars += `<div style="height:4px;flex:1;border-radius:4px;background:${i<ctx.step?'var(--purple)':'var(--border)'};"></div>`;
  }
  const qText = typeof s.q==='function' ? s.q(ctx.answers) : s.q;
  let body = '';
  if(s.type==='text'){
    body = `
      <form onsubmit="event.preventDefault(); quizTextNext('${s.key}'); return false;">
        <input class="input" id="quiz-text-input" type="${s.inputType||'text'}" placeholder="${esc(s.placeholder||'')}" autocomplete="off" style="margin-bottom:6px;"/>
        <div id="quiz-text-err" style="display:none;color:#DC2626;font-size:12.5px;margin-bottom:10px;">Please fill this in</div>
        <button type="submit" class="btn btn-primary btn-block" style="margin-top:6px;">Continue →</button>
      </form>`;
  } else {
    body = '<div>' + s.opts.map(o=>`<button class="quiz-opt" onclick="quizAnswer('${s.key}','${esc(o.val)}')" style="text-align:left;padding:13px 16px;border-radius:10px;border:1.5px solid var(--border);background:#fff;font-size:14px;font-weight:600;color:var(--ink);cursor:pointer;font-family:inherit;width:100%;margin-bottom:10px;">${esc(o.label)}</button>`).join('') + '</div>';
  }
  return `
    <div class="ai-badge">✨ Exampoll AI · College Finder</div>
    <div style="display:flex;gap:6px;margin:14px 0 20px;">${bars}</div>
    <p style="font-size:12px;font-weight:600;color:var(--purple);text-transform:uppercase;letter-spacing:.06em;margin:0 0 8px;">Question ${ctx.step+1} of ${steps.length}</p>
    <h3 style="font-size:19px;font-weight:700;margin:0 0 18px;line-height:1.3;">${qText}</h3>
    ${body}
    <button onclick="closeQuiz()" style="width:100%;text-align:center;padding:8px;border:none;background:none;color:var(--slate-light);font-size:12.5px;cursor:pointer;font-family:inherit;margin-top:4px;">Cancel</button>
  `;
}
function quizTextNext(key){
  const el = document.getElementById('quiz-text-input');
  const val = (el.value||'').trim();
  const errEl = document.getElementById('quiz-text-err');
  if(!val){ errEl.textContent='Please fill this in'; errEl.style.display='block'; el.focus(); return; }
  if(key==='mobile' && !validMobile(val)){ errEl.textContent='Enter a valid 10-digit mobile number'; errEl.style.display='block'; el.focus(); return; }
  State.quizCtx.answers[key] = val;
  advanceQuiz();
}
function quizAnswer(key, val){
  State.quizCtx.answers[key] = val;
  advanceQuiz();
}
function advanceQuiz(){
  const ctx = State.quizCtx;
  ctx.step++;
  const steps = visibleQuizSteps(ctx.answers);
  if(ctx.step >= steps.length){ quizFinish(); return; }
  document.getElementById('modal-root').innerHTML = quizModalHTML();
  const input = document.getElementById('quiz-text-input');
  if(input) input.focus();
}
function quizMatches(a){
  const all = publishedColleges();
  const courseMap = {
    'science-UG':'crs-btech-cse','science-PG':'crs-mtech-cse','science-':'crs-btech-cse',
    'business-UG':'crs-bba','business-PG':'crs-mba','business-':'crs-bba',
    'commerce-UG':'crs-bcom','commerce-PG':'crs-ma-eco','commerce-':'crs-bcom',
    'arts-UG':'crs-ba-jmc','arts-PG':'crs-ma-eco','arts-':'crs-ba-jmc'
  };
  let courseId = a.subject ? (courseMap[a.subject+'-'+(a.level||'')] || '') : '';
  if(a.where==='online'){ if(courseId==='crs-mba') courseId='crs-online-mba'; if(courseId==='crs-bba') courseId='crs-online-bba'; }
  let pool = a.where==='abroad' ? all.filter(c=>c.abroad) : a.where==='online' ? all.filter(c=>c.onlineDegree || (c.courses||[]).some(x=>x.mode==='Online')) : all.filter(c=>!c.abroad);
  if(a.where==='abroad' && a.country){ const p=pool.filter(c=>(c.country||'')===a.country || (c.state||'')===a.country); if(p.length) pool=p; }
  if(!pool.length) pool = all;
  const band = {u1:[0,100000],'1-3':[100000,300000],'3-6':[300000,600000]}[a.fee];
  const score = c=>{
    let s=0, exact=true;
    const cm = courseId ? c.courses.some(x=>x.courseId===courseId) : true;
    const lm = a.level ? c.courses.some(x=>courseLevel(x.courseId)===a.level) : true;
    let fm = true, near = false;
    if(band){ const mf=minFee(c); if(mf==null||!isFinite(mf)){ fm=false; } else { fm = mf>=band[0] && mf<=band[1]; near = !fm && mf>=band[0]*0.6 && mf<=band[1]*1.5; } }
    if(cm) s+=3; else exact=false;
    if(lm) s+=2; else exact=false;
    if(fm) s+=2; else { exact=false; if(near) s+=1; }
    return { c, s, exact, cm, lm, fm, near };
  };
  const scored = pool.map(score).sort((x,y)=>y.s-x.s || (y.c.rating||0)-(x.c.rating||0));
  const exact = scored.filter(x=>x.exact);
  const similar = scored.filter(x=>!x.exact && x.s>0);
  const list = exact.concat(similar).map(x=>{
    let why='';
    if(!x.exact){ const r=[]; if(!x.cm) r.push('a different course'); if(!x.lm) r.push('a different level'); if(!x.fm) r.push(x.near?'a slightly different fee':'a different fee'); why='Similar: '+r.join(', '); }
    return { c:x.c, exact:x.exact, why };
  });
  return { courseId, list, exactCount: exact.length };
}
function quizFinish(){
  const a = State.quizCtx.answers;
  const m = quizMatches(a);
  State.quizCtx.result = m;
  State.listingFilters = m.exactCount ? { city:'', courseId:m.courseId, level:a.level||'', fee:a.fee||'', type:a.where==='abroad'?'Foreign':'', popularOnly:false, q:'' } : { city:'', courseId:'', level:'', fee:'', type:a.where==='abroad'?'Foreign':'', popularOnly:false, q:'' };
  document.getElementById('modal-root').innerHTML = quizResultHTML();
}
function quizResultHTML(){
  const ctx = State.quizCtx, m = ctx.result, top = m.list.slice(0,3);
  const cards = top.length ? top.map(x=>{
    const c=x.c, mf = minFee(c);
    return `<a class="qr-card ${x.exact?'':'sim'}" href="/college/${c.id}" data-nav onclick="closeQuiz()"><span class="qr-tag ${x.exact?'ex':'sm'}">${x.exact?'Exact match':esc(x.why)}</span><b>${esc(c.name)}</b><span>${esc(c.city||'')}${c.type?' · '+esc(c.type):''}</span><em>${mf&&isFinite(mf)?'Courses from '+fmtFee(mf)+' / year':'Fees on request'}</em></a>`;
  }).join('') : '<p style="color:var(--slate);margin:0 0 10px;">We could not find a close match yet. A counsellor can suggest options for you.</p>';
  const head = !top.length ? 'Let us help you' : m.exactCount>=top.length ? 'Your top matches' : m.exactCount>0 ? 'Exact and similar matches' : 'No exact match, here are similar colleges';
  return `<div class="modal-overlay" onclick="if(event.target===this) closeQuiz()"><div class="modal ai-modal" style="padding:24px 22px;">
    <div class="ai-badge">✨ Exampoll AI · College Finder</div>
    <h3 style="font-size:20px;margin:12px 0 4px;">${head}</h3>
    <p style="color:var(--slate);font-size:13px;margin:0 0 12px;">Matched from your answers and the colleges listed on Exampoll. Fees are as listed; confirm with the college.</p>
    <div class="qr-list">${cards}</div>
    <form class="qr-form" onsubmit="return quizLead(event)">
      <b>Want fee details and a free counsellor call?</b>
      <input class="input" name="name" placeholder="Your name" autocomplete="name" required/>
      <input class="input" name="mobile" type="tel" inputmode="numeric" placeholder="10-digit mobile number" autocomplete="tel" required/>
      <div id="qr-err" style="display:none;color:#DC2626;font-size:12.5px;"></div>
      <button class="btn btn-primary btn-block" type="submit">Get free counselling</button>
      <p class="no-spam">🔒 Used only to contact you about this request. Free for students.</p>
    </form>
    <button class="qr-all" onclick="closeQuiz();go('/colleges');window.scrollTo(0,0);">See all colleges →</button>
  </div></div>`;
}
async function quizLead(e){
  e.preventDefault();
  const f = e.target, a = State.quizCtx.answers, m = State.quizCtx.result;
  const name = f.name.value.trim(), mobile = f.mobile.value.trim(), err = document.getElementById('qr-err');
  if(!name){ err.textContent='Please enter your name'; err.style.display='block'; return false; }
  if(!validMobile(mobile)){ err.textContent='Enter a valid 10-digit mobile number'; err.style.display='block'; return false; }
  const parts = [];
  if(a.level) parts.push('Level: '+a.level);
  if(a.where) parts.push('Study mode: '+(a.where==='abroad'?'Study Abroad':a.where==='online'?'Online':'India campus'));
  if(a.country) parts.push('Country: '+a.country);
  if(a.fee) parts.push('Yearly budget: '+a.fee);
  const names = m.list.slice(0,3).map(x=>x.c.name+(x.exact?'':' (similar)'));
  if(names.length) parts.push('Shown matches: '+names.join(', '));
  const rec = { id: uid('enq'), name, mobile, email:'', course: m.courseId?courseName(m.courseId):'', college:'', location:'',
    qualification: a.level==='PG'?'Graduate':(a.level==='UG'?'12th':''), message:'Exampoll AI quiz — '+parts.join(' · '), date:new Date().toISOString(), status:'New' };
  try{
    const { error } = await sb.from('enquiries').insert([{ id:rec.id, name:rec.name, mobile:rec.mobile, email:rec.email, course:rec.course, college:rec.college, location:rec.location, qualification:rec.qualification, message:rec.message, status:rec.status, user_id:(State.student&&State.student.user)?State.student.user.id:null }]);
    if(error) throw error;
    State.enquiries.unshift(rec);
  }catch(x){}
  document.getElementById('modal-root').innerHTML = `<div class="modal-overlay" onclick="if(event.target===this) closeQuiz()"><div class="modal ai-modal success-panel" style="padding:30px 26px;text-align:center;">
    <div class="glyph">✓</div><h3 style="margin-top:12px;">Thank you, ${esc(name)}!</h3>
    <p style="color:var(--slate);margin-top:8px;">A counsellor will call you on ${esc(mobile)}. Meanwhile, explore your matches.</p>
    <button class="btn btn-primary btn-block" style="margin-top:20px;" onclick="closeQuiz();go('/colleges');window.scrollTo(0,0);">See matching colleges →</button></div></div>`;
  return false;
}
function renderModal(){
  if(State.pathCtx){ renderPathModal(); return; }
  const root = document.getElementById('modal-root');
  if(!State.enquiryCtx){ root.innerHTML=''; return; }
  const ctx = State.enquiryCtx;
  const college = ctx.collegeId ? collegeById(ctx.collegeId) : null;
  if(ctx.submitted){
    root.innerHTML = `<div class="modal-overlay" onclick="if(event.target===this) closeEnquiry()">
      <div class="modal"><div class="modal-body success-panel">
        <div class="glyph">✓</div>
        <h3>Thank you!</h3>
        <p style="color:var(--slate);margin-top:8px;">Our admission counsellor will contact you shortly.</p>
        <button class="btn btn-primary btn-block" style="margin-top:20px;" onclick="closeEnquiry()">Close</button>
      </div></div></div>`;
    return;
  }
  root.innerHTML = `
  <div class="modal-overlay" onclick="if(event.target===this) closeEnquiry()">
    <div class="modal">
      <div class="modal-head">
        <div><h3>Get Admission Guidance</h3><p>${college? 'Enquiring about '+esc(college.name) : "Tell us what you're looking for"}</p></div>
        <button class="modal-close" onclick="closeEnquiry()">✕</button>
      </div>
      <div class="modal-body">
        <ul class="value-props">
          <li>✓ Free profile review</li>
          <li>✓ Course-to-career counselling</li>
          <li>✓ Clear fee and course details</li>
        </ul>
        <form id="enquiry-form" onsubmit="return submitEnquiry(event)">
          <div class="field-row">
            <div class="field" data-f="name"><label>Student Name</label><input class="input" name="name" placeholder="Full name" value="${esc(stuPre('name'))}"/><div class="err">Please enter your name</div></div>
            <div class="field" data-f="mobile"><label>Mobile Number</label><input class="input" name="mobile" id="enq-mobile" value="${esc(stuPre('phone'))}" placeholder="10-digit mobile number"/><div class="err">Enter a valid mobile number</div></div>
          </div>
          <div class="field" data-f="email"><label>Email</label><input class="input" name="email" placeholder="you@example.com" value="${esc(stuPre('email'))}"/><div class="err">Enter a valid email</div></div>
          <div class="field-row">
            <div class="field"><label>Preferred Course</label>
              <select name="course">
                <option value="">Select a course</option>
                ${State.catalog.map(c=>`<option value="${c.id}" ${ctx.courseId===c.id?'selected':''}>${esc(c.name)}</option>`).join('')}
              </select>
            </div>
            <div class="field"><label>Preferred College</label>
              <select name="college">
                <option value="">Select a college</option>
                ${State.colleges.map(c=>`<option value="${c.id}" ${ctx.collegeId===c.id?'selected':''}>${esc(c.name)}</option>`).join('')}
              </select>
            </div>
          </div>
          <button class="btn btn-primary btn-block" type="submit">Get Admission Guidance</button>
          <p class="no-spam">🔒 We use your details only to contact you about this enquiry.</p>
        </form>
      </div>
    </div>
  </div>`;
}
function validEmail(v){ return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
function validMobile(v){ return /^[6-9]\d{9}$/.test(v.replace(/\D/g,'').slice(-10)); }
async function submitEnquiry(e){
  e.preventDefault();
  const form = e.target;
  const name = form.name.value.trim();
  const mobile = document.getElementById('enq-mobile').value.trim();
  const email = form.email.value.trim();
  let ok = true;
  form.querySelectorAll('.field[data-f]').forEach(f=>f.classList.remove('invalid'));
  if(!name){ form.querySelector('[data-f="name"]').classList.add('invalid'); ok=false; }
  if(!validMobile(mobile)){ form.querySelector('[data-f="mobile"]').classList.add('invalid'); ok=false; }
  if(!validEmail(email)){ form.querySelector('[data-f="email"]').classList.add('invalid'); ok=false; }
  if(!ok) return false;
  const rec = {
    id: uid('enq'), name, mobile, email,
    course: form.course.value ? courseName(form.course.value) : '',
    college: form.college.value ? collegeById(form.college.value).name : '',
    location: '', qualification: '', message: '', date: new Date().toISOString(), status:'New'
  };
  try{
    const { error } = await sb.from('enquiries').insert([{
      id: rec.id, name: rec.name, mobile: rec.mobile, email: rec.email, course: rec.course,
      college: rec.college, location: rec.location, qualification: rec.qualification,
      message: rec.message, status: rec.status
    }]);
    if(error) throw error;
  }catch(err){ showToast('Could not submit — please try again'); return false; }
  State.enquiries.unshift(rec);
  State.enquiryCtx.submitted = true;
  renderModal();
  return false;
}

/* ================= ADMIN ================= */

async function adminLogin(e){
  e.preventDefault();
  const email = document.getElementById('admin-email').value.trim();
  const pass = document.getElementById('admin-pass').value;
  const errEl = document.getElementById('admin-login-err');
  const btn = document.getElementById('admin-login-btn');
  errEl.style.display='none';
  if(btn){ btn.disabled = true; btn.textContent = 'Signing in...'; }
  try{
    const { error } = await sb.auth.signInWithPassword({ email, password: pass });
    if(error) throw error;
    State.adminAuthed = true;
    State.adminSection='overview';
    await loadAll();
    render();
  }catch(err){
    errEl.textContent = err && err.message ? err.message : 'Incorrect email or password. Try again.';
    errEl.style.display='block';
    if(btn){ btn.disabled = false; btn.textContent = 'Sign in'; }
  }
  return false;
}
async function adminLogout(){
  try{ await sb.auth.signOut(); }catch(err){}
  State.adminAuthed = false;
  go('/');
}

function pageAdmin(){
  if(!State.adminAuthed){
    return header() + `
    <div class="admin-login-wrap">
      <div class="admin-login-card">
        <img src="${LOGO_FULL}" alt="Exampoll" style="height:52px;width:auto;margin-bottom:18px;"/>
        <h2 style="margin-bottom:6px;">Admin Login</h2>
        <p style="color:var(--slate);font-size:13.5px;margin-bottom:22px;">Sign in to manage colleges, courses and enquiries.</p>
        <form onsubmit="return adminLogin(event)">
          <div class="field"><label>Admin email</label><input class="input" type="email" id="admin-email" placeholder="you@exampoll.online" autocomplete="off"/></div>
          <div class="field"><label>Admin password</label><input class="input" type="password" id="admin-pass" placeholder="Enter admin password" autocomplete="off"/></div>
          <p id="admin-login-err" style="display:none;color:var(--danger);font-size:12.5px;margin-bottom:10px;">Incorrect password. Try again.</p>
          <button class="btn btn-primary btn-block" type="submit" id="admin-login-btn">Sign in</button>
        </form>
        <div class="hint">Secured by Supabase Auth. Sign in with the admin account created in your Supabase project.</div>
      </div>
    </div>` + mobileDrawer();
  }
  const sec = State.adminSection;
  let content = '';
  if(sec==='overview') content = adminOverview();
  else if(sec==='colleges') content = adminColleges();
  else if(sec==='courses') content = adminCourses();
  else if(sec==='blogs') content = adminBlogs();
  else if(sec==='students') content = adminStudents();
  else if(sec==='cuetd') content = cuetTabs(sec)+adminCuetDash();
  else if(sec==='cuetr') content = cuetTabs(sec)+adminCuetResults();
  else if(sec==='cuetcol') content = cuetTabs(sec)+adminCuetColleges();
  else if(sec==='cuetq') content = cuetTabs(sec)+adminCuetQuestions();
  else if(sec==='cuet') content = cuetTabs(sec)+adminCuet();
  else if(sec==='cuetc') content = cuetTabs(sec)+adminCuetContent();
  else if(sec==='cuetl') content = cuetTabs(sec)+adminCuetLeads();
  else if(sec==='biz_deals') content = bizTabs(sec)+adminBizDeals();
  else if(sec==='biz_adm') content = bizTabs(sec)+adminBizAdm();
  else if(sec==='biz_books') content = bizTabs(sec)+adminBizBooks();
  else if(sec==='enquiries') content = adminEnquiries();
  else if(sec==='settings') content = adminSettings();

  return header() + `
  <div class="admin-shell">
    <aside class="admin-side">
      <div class="grp ${sec==='overview'?'active':''}" onclick="State.adminSection='overview';render();">📊 Overview</div>
      <div class="grp ${sec==='colleges'?'active':''}" onclick="State.adminSection='colleges';State.adminEditingCollege=null;render();">🏫 Colleges</div>
      <div class="grp ${sec==='courses'?'active':''}" onclick="State.adminSection='courses';State.adminEditingCourse=null;render();">🎓 Courses</div>
      <div class="grp ${sec==='blogs'?'active':''}" onclick="State.adminSection='blogs';State.adminEditingBlog=null;render();">📝 Blogs</div>
      <div class="grp ${CUET_SECS.includes(sec)?'active':''}" onclick="State.adminSection='cuetd';render();cuetAdminLoad();">🎯 CUET Admin${cuetLeadList().filter(e=>e.status==='New').length?` <span class="badge">${cuetLeadList().filter(e=>e.status==='New').length}</span>`:''}</div>
      <div class="grp ${BIZ_SECS.includes(sec)?'active':''}" onclick="State.adminSection='biz_deals';render();bizLoad();">💼 Business${bizBookOrders().filter(e=>e.status==='New').length?` <span class="badge">${bizBookOrders().filter(e=>e.status==='New').length}</span>`:''}</div>
      <div class="grp ${sec==='students'?'active':''}" onclick="State.adminSection='students';render();adminStudentsLoad();">🧑‍🎓 Students</div>
      <div class="grp ${sec==='enquiries'?'active':''}" onclick="State.adminSection='enquiries';render();">✉️ Enquiries</div>
      <div class="grp ${sec==='settings'?'active':''}" onclick="State.adminSection='settings';render();">⚙️ Site Settings</div>
      <div class="divider"></div>
      <div class="grp" onclick="go('/')">← View site</div>
      <div class="grp" onclick="adminLogout()">Log out</div>
    </aside>
    <main class="admin-main">${content}</main>
  </div>` + mobileDrawer();
}

function adminOverview(){
  const newCount = State.enquiries.filter(e=>e.status==='New').length;
  const convertedCount = State.enquiries.filter(e=>e.status==='Converted').length;
  return `
  <div class="admin-topbar"><h2>Overview</h2></div>
  <div class="kpi-row">
    <div class="kpi"><div class="lbl">Colleges</div><div class="val">${State.colleges.length}</div></div>
    <div class="kpi"><div class="lbl">Courses</div><div class="val">${State.catalog.length}</div></div>
    <div class="kpi"><div class="lbl">Total enquiries</div><div class="val">${State.enquiries.length}</div></div>
    <div class="kpi"><div class="lbl">New / Converted</div><div class="val">${newCount} / ${convertedCount}</div></div>
  </div>
  <div class="admin-table-wrap">
    <table class="admin-table">
      <thead><tr><th>Student</th><th>Course</th><th>College</th><th>Date</th><th>Status</th></tr></thead>
      <tbody>
      ${State.enquiries.slice(0,6).map(e=>`<tr>
        <td><strong>${esc(e.name)}</strong><br><span style="color:var(--slate-light);font-size:12px;">${esc(e.mobile)}</span></td>
        <td>${esc(e.course||'—')}</td><td>${esc(e.college||'—')}</td>
        <td>${new Date(e.date).toLocaleDateString('en-IN')}</td>
        <td><span class="badge ${e.status}">${e.status}</span></td>
      </tr>`).join('') || `<tr><td colspan="5" style="text-align:center;padding:30px;color:var(--slate-light);">No enquiries yet</td></tr>`}
      </tbody>
    </table>
  </div>`;
}

/* ---- Admin: Colleges ---- */
function adminColleges(){
  if(State.adminEditingCollege !== null) return adminCollegeEditor(State.adminEditingCollege);
  return `
  <div class="admin-topbar"><h2>Colleges</h2><button class="btn btn-primary" onclick="startNewCollege()">+ Add College</button></div>
  <div class="admin-table-wrap">
    <table class="admin-table">
      <thead><tr><th>College</th><th>Location</th><th>Courses</th><th>Starting Fee</th><th>Status</th><th></th></tr></thead>
      <tbody>
      ${State.colleges.map(c=>`<tr>
        <td><strong>${esc(c.name)}</strong></td>
        <td>${esc(c.city)}, ${esc(c.abroad? (c.country||c.state) : c.state)}</td>
        <td>${c.courses.length}</td>
        <td class="mono">${fmtFee(minFee(c))}</td>
        <td><span class="badge ${c.published?'pub':'unpub'}">${c.published?'Published':'Unpublished'}</span></td>
        <td><div class="row-actions">
          <button class="btn btn-outline btn-sm" onclick="editCollege('${c.id}')">Edit</button>
          <button class="btn btn-outline btn-sm" onclick="togglePublish('${c.id}')">${c.published?'Unpublish':'Publish'}</button>
          <button class="btn btn-danger btn-sm" onclick="deleteCollege('${c.id}')">Delete</button>
        </div></td>
      </tr>`).join('') || `<tr><td colspan="6" style="text-align:center;padding:30px;color:var(--slate-light);">No colleges yet — add your first one.</td></tr>`}
      </tbody>
    </table>
  </div>`;
}
function startNewCollege(){
  State.adminEditingCollege = { id:null, name:'', city:'', state:'', country:'', address:'', imageUrl:'', type:'Private', established:new Date().getFullYear(), rating:4.0, reviewCount:0, ranking:'', brochureUrl:'', description:'', placement:'', admissionProcess:'', highlights:['','','',''], published:true, abroad:false, onlineDegree:false, courses:[] };
  render();
}
function editCollege(id){ State.adminEditingCollege = JSON.parse(JSON.stringify(collegeById(id))); render(); }
function togglePublish(id){ const c = collegeById(id); c.published = !c.published; saveColleges(); render(); showToast(c.published?'College published':'College unpublished'); }
async function deleteCollege(id){
  if(!confirm('Delete this college? This cannot be undone.')) return;
  await deleteCollegeRow(id);
  State.colleges = State.colleges.filter(c=>c.id!==id);
  render(); showToast('College deleted');
}
function adminCollegeEditor(draft){
  const isNew = !draft.id;
  return `
  <div class="admin-topbar"><h2>${isNew?'Add College':'Edit College'}</h2><button class="btn btn-ghost" onclick="State.adminEditingCollege=null;render();">← Back to list</button></div>
  <div class="editor-panel">
    <h3>Basic details</h3>
    <div class="form-grid">
      <div class="field full"><label>College Name</label><input class="input" id="f-name" value="${esc(draft.name)}" placeholder="e.g. Amity University"/></div>
      <div class="field"><label>City</label><input class="input" id="f-city" value="${esc(draft.city)}" placeholder="e.g. Noida"/></div>
      <div class="field"><label>State (for India colleges)</label><input class="input" id="f-state" value="${esc(draft.state)}" placeholder="e.g. Uttar Pradesh"/></div>
      <div class="field"><label>Country (only for Study Abroad universities)</label><input class="input" id="f-country" value="${esc(draft.country||'')}" placeholder="e.g. Canada, UK, Australia"/></div>
      <div class="field full"><label>Full Address (optional)</label><input class="input" id="f-address" value="${esc(draft.address||'')}" placeholder="e.g. Sector 125, Noida-Greater Noida Expressway"/></div>
      <div class="field"><label>University Type</label>
        <select id="f-type"><option ${draft.type==='Private'?'selected':''}>Private</option><option ${draft.type==='Deemed'?'selected':''}>Deemed</option><option ${draft.type==='State-Private'?'selected':''}>State-Private</option><option ${draft.type==='Foreign'?'selected':''}>Foreign</option></select>
      </div>
      <div class="field"><label>Established Year</label><input class="input" id="f-est" type="number" value="${draft.established}"/></div>
      <div class="field"><label>Popularity Rating (0–5)</label><input class="input" id="f-rating" type="number" step="0.1" min="0" max="5" value="${draft.rating}"/></div>
      <div class="field"><label>Review Count</label><input class="input" id="f-reviews" type="number" min="0" value="${draft.reviewCount||0}"/></div>
      <div class="field full"><label>Ranking Text (shown on card &amp; detail page, optional)</label><input class="input" id="f-ranking" value="${esc(draft.ranking||'')}" placeholder="e.g. Ranked 1 out of 500 Colleges in India"/></div>
      <div class="field full"><label>Short Description</label><textarea id="f-desc" placeholder="About the college...">${esc(draft.description)}</textarea></div>
      <div class="field full"><label>Highlights (one per line)</label><textarea id="f-highlights" placeholder="NAAC A+ accredited&#10;Strong placement record">${esc(draft.highlights.join(String.fromCharCode(10)))}</textarea></div>
      <div class="field full"><label>Placement Details</label><textarea id="f-placement" placeholder="Average package, top recruiters, placement %...">${esc(draft.placement||'')}</textarea></div>
      <div class="field full"><label>Admission Process</label><textarea id="f-admission" placeholder="Eligibility, entrance exam, application steps...">${esc(draft.admissionProcess||'')}</textarea></div>
      <div class="field full"><label>College Photo</label>
        <input type="file" class="input" id="f-image-file" accept="image/*" onchange="uploadCollegeImage(this)"/>
        <input type="hidden" id="f-image" value="${esc(draft.imageUrl||'')}"/>
        <div id="f-image-preview" style="margin-top:8px;">${draft.imageUrl?`<img src="${esc(draft.imageUrl)}" alt="College preview" style="height:80px;border-radius:8px;"/>`:''}</div>
        <p style="font-size:12px;color:var(--slate-light);margin-top:4px;">Uploads to your Supabase Storage bucket "college-images" (must be created once — see setup notes).</p>
      </div>
      <div class="field full"><label>Brochure (PDF)</label>
        <input type="file" class="input" id="f-brochure-file" accept="application/pdf" onchange="uploadCollegeBrochure(this)"/>
        <input type="hidden" id="f-brochure" value="${esc(draft.brochureUrl||'')}"/>
        <div id="f-brochure-preview" style="margin-top:8px;font-size:13px;">${draft.brochureUrl?`<a href="${esc(draft.brochureUrl)}" target="_blank" rel="noopener">📄 Current brochure — open</a>`:''}</div>
        <p style="font-size:12px;color:var(--slate-light);margin-top:4px;">Uploads to Supabase Storage bucket "college-brochures" (create it once — public bucket, same as college-images). Leave empty and the card will show "Request Brochure" (opens the enquiry form) instead.</p>
      </div>
      <div class="field"><label class="switch"><input type="checkbox" id="f-pub" ${draft.published?'checked':''}/> Published (visible to students)</label></div>
      <div class="field"><label class="switch"><input type="checkbox" id="f-abroad" ${draft.abroad?'checked':''}/> Study Abroad (show in foreign-university section)</label></div>
      <div class="field"><label class="switch"><input type="checkbox" id="f-online" ${draft.onlineDegree?'checked':''}/> Online Degree (show in online-degrees section)</label></div>
    </div>
  </div>
  <div class="editor-panel">
    <h3>Courses &amp; Fees</h3>
    <div id="course-rows">
      ${draft.courses.map((c,i)=>courseRow(c,i)).join('')}
    </div>
    <button class="btn btn-outline btn-sm" onclick="addCourseRow()">+ Add course</button>
  </div>
  ${adminCollegeCuetBlock(draft)}
  <div style="display:flex;gap:10px;">
    <button class="btn btn-primary" data-label="Save College" onclick="this.disabled=true;this.textContent='Saving...';saveCollegeDraft(${isNew}, this)">Save College</button>
    <button class="btn btn-outline" onclick="State.adminEditingCollege=null;render();">Cancel</button>
  </div>`;
}
async function uploadImageTo(input, bucket, hiddenId, previewId){
  const file = input.files && input.files[0];
  if(!file) return;
  const preview = document.getElementById(previewId);
  preview.innerHTML = 'Uploading…';
  try{
    const path = `${Date.now()}_${file.name.replace(/[^a-zA-Z0-9._-]/g,'')}`;
    const { error } = await sb.storage.from(bucket).upload(path, file, { upsert:true });
    if(error) throw error;
    const { data } = sb.storage.from(bucket).getPublicUrl(path);
    document.getElementById(hiddenId).value = data.publicUrl;
    preview.innerHTML = `<img src="${data.publicUrl}" alt="Uploaded preview" style="height:80px;border-radius:8px;"/>`;
    showToast('Image uploaded');
  }catch(err){
    preview.innerHTML = '';
    showToast(`Upload failed: ${(err && err.message) || `check the "${bucket}" bucket exists`}`);
  }
}
async function uploadCollegeBrochure(input){
  const file = input.files && input.files[0];
  if(!file) return;
  const preview = document.getElementById('f-brochure-preview');
  preview.innerHTML = 'Uploading…';
  try{
    const path = `${Date.now()}_${file.name.replace(/[^a-zA-Z0-9._-]/g,'')}`;
    const { error } = await sb.storage.from('college-brochures').upload(path, file, { upsert:true });
    if(error) throw error;
    const { data } = sb.storage.from('college-brochures').getPublicUrl(path);
    document.getElementById('f-brochure').value = data.publicUrl;
    preview.innerHTML = `<a href="${data.publicUrl}" target="_blank" rel="noopener">📄 Brochure uploaded — open</a>`;
    showToast('Brochure uploaded');
  }catch(err){
    preview.innerHTML = '';
    showToast('Upload failed: ' + (err && err.message ? err.message : 'check the "college-brochures" bucket exists'));
  }
}
async function uploadCollegeImage(input){ return uploadImageTo(input, 'college-images', 'f-image', 'f-image-preview'); }
async function uploadBlogImage(input){ return uploadImageTo(input, 'blog-images', 'b-image', 'b-image-preview'); }
function courseRow(c,i){
  return `<div class="course-row" data-row="${i}">
    <select class="cr-course">${State.catalog.map(cc=>`<option value="${cc.id}" ${c.courseId===cc.id?'selected':''}>${esc(cc.name)}</option>`).join('')}</select>
    <input class="input cr-duration" placeholder="Duration" value="${esc(c.duration||'')}"/>
    <input class="input cr-fee" type="number" placeholder="Fee (₹)" value="${c.fee||''}"/>
    <select class="cr-mode"><option ${c.mode==='Full-time'||!c.mode?'selected':''}>Full-time</option><option ${c.mode==='Online'?'selected':''}>Online</option></select>
    <button type="button" class="mini-x" onclick="removeCourseRow(this)">✕</button>
  </div>`;
}
function addCourseRow(){
  const wrap = document.getElementById('course-rows');
  const div = document.createElement('div');
  div.innerHTML = courseRow({courseId:State.catalog[0]?.id||'', duration:'', fee:'', mode:'Full-time'}, wrap.children.length);
  wrap.appendChild(div.firstElementChild);
}
function removeCourseRow(btn){ btn.closest('.course-row').remove(); }
async function saveCollegeDraft(isNew, btn){
  const name = document.getElementById('f-name').value.trim();
  if(!name){ showToast('College name is required'); resetBtn(btn); return; }
  const rows = [...document.querySelectorAll('#course-rows .course-row')].map(r=>({
    courseId: r.querySelector('.cr-course').value,
    duration: r.querySelector('.cr-duration').value.trim(),
    fee: Number(r.querySelector('.cr-fee').value)||0,
    mode: r.querySelector('.cr-mode').value
  }));
  const draft = State.adminEditingCollege;
  const cuet = readCollegeCuet();
  if(!cuet){ resetBtn(btn); return; }
  const obj = {
    id: draft.id || uid('col'),
    slug: slugify(name), name,
    city: document.getElementById('f-city').value.trim(),
    state: document.getElementById('f-state').value.trim(),
    country: document.getElementById('f-country').value.trim(),
    address: document.getElementById('f-address').value.trim(),
    imageUrl: document.getElementById('f-image').value.trim(),
    type: document.getElementById('f-type').value,
    established: Number(document.getElementById('f-est').value)||new Date().getFullYear(),
    rating: Number(document.getElementById('f-rating').value)||4.0,
    reviewCount: Number(document.getElementById('f-reviews').value)||0,
    ranking: document.getElementById('f-ranking').value.trim(),
    brochureUrl: document.getElementById('f-brochure').value.trim(),
    description: document.getElementById('f-desc').value.trim(),
    placement: document.getElementById('f-placement').value.trim(),
    admissionProcess: document.getElementById('f-admission').value.trim(),
    highlights: document.getElementById('f-highlights').value.split(/\r?\n/).map(s=>s.trim()).filter(Boolean),
    published: document.getElementById('f-pub').checked,
    abroad: document.getElementById('f-abroad').checked,
    onlineDegree: document.getElementById('f-online').checked,
    cuetAccepted: cuet.accepted,
    cuetDetails: cuet.details,
    courses: rows
  };
  if(isNew) State.colleges.push(obj);
  else State.colleges = State.colleges.map(c=>c.id===obj.id?obj:c);
  await saveColleges();
  State.adminEditingCollege = null;
  render();
  showToast(isNew?'College added':'College updated');
}

/* ---- Admin: CUET page ---- */
const CU_KINDS = {
  points: { fields:[['text','Point shown on the homepage card']] },
  faq:    { fields:[['q','Question'],['a','Answer','textarea']] },
  mats:   { fields:[['title','Title'],['desc','Short description'],['type','Type (e.g. Notes, Practice paper)'],['url','File or link (https://)']] },
  test:   { fields:[['quote','What the student said (only with permission)','textarea'],['name','Student name or initials'],['course','Course / college']] },
  cmats:  { fields:[['title','Title'],['type','Type (e.g. Notes, Practice paper)'],['url','File or link (https://)']] }
};
function cuRowHTML(kind, values){
  const spec = CU_KINDS[kind];
  const inner = spec.fields.map(([k, ph, t]) => t === 'textarea'
    ? `<textarea class="input cu-f" data-k="${k}" rows="2" placeholder="${esc(ph)}">${esc(values[k]||'')}</textarea>`
    : `<input class="input cu-f" data-k="${k}" placeholder="${esc(ph)}" value="${esc(values[k]||'')}"/>`).join('');
  return `<div class="cu-row" data-row>${inner}<button type="button" class="mini-x" onclick="this.closest('[data-row]').remove()" aria-label="Remove row">✕</button></div>`;
}
function cuRowsBlock(kind, rows){
  return `<div id="cu-${kind}" class="cu-list">${rows.map(r => cuRowHTML(kind, r)).join('')}</div>
  <button type="button" class="btn btn-outline btn-sm" onclick="cuAddRow('${kind}')">+ Add</button>`;
}
function cuAddRow(kind){
  const wrap = document.getElementById('cu-' + kind);
  wrap.insertAdjacentHTML('beforeend', cuRowHTML(kind, {}));
  const first = wrap.lastElementChild && wrap.lastElementChild.querySelector('.cu-f');
  if(first) first.focus();
}
function cuCollect(kind){
  return [...document.querySelectorAll('#cu-' + kind + ' [data-row]')].map(r => {
    const o = {};
    r.querySelectorAll('.cu-f').forEach(i => o[i.dataset.k] = i.value.trim());
    return o;
  }).filter(o => Object.values(o).some(Boolean));
}
function resetBtn(btn){ if(btn){ btn.disabled = false; btn.textContent = btn.dataset.label || 'Save'; } }
const isHttpOrEmpty = v => !v || /^https?:\/\//i.test(v);

/* ================= CUET ADMIN HUB ================= */
const CUET_SECS = ['cuetd','cuet','cuetcol','cuetc','cuetq','cuetl','cuetr'];
function cuetTabs(sec){
  const T=[['cuetd','📊 Dashboard'],['cuetcol','🎓 Colleges'],['cuetq','🧪 Questions'],['cuetr','📈 Test results'],['cuetl','🎯 Leads'],['cuetc','📚 Content'],['cuet','⚙️ Page settings']];
  return `<div class="cu-tabs" role="tablist">${T.map(([k,l])=>`<button type="button" role="tab" aria-selected="${sec===k}" class="${sec===k?'on':''}" onclick="State.adminSection='${k}';render();cuetAdminLoad();">${l}</button>`).join('')}</div>`;
}
async function cuetAdminLoad(){
  try{
    await cqLoad();
    const r = await sb.from('cuet_attempts').select('id,created_at,stream,subject,name,score,score_pct,correct,wrong,skipped,total,user_id').order('created_at',{ascending:false}).limit(500);
    State.cuetAtt = r.data || []; State.cuetAttLoaded = true;
  }catch(e){ State.cuetAttLoaded = true; }
  if(CUET_SECS.includes(State.adminSection)) render();
}
function adminCuetDash(){
  const cfg = cuetCfg(), cols = State.colleges.filter(c=>c.cuetAccepted && c.published);
  const qs = State.cuetQ || [], pub = qs.filter(q=>q.published!==false);
  const att = State.cuetAtt || [], leads = cuetLeadList(), newL = leads.filter(e=>e.status==='New');
  const bySub = {}; pub.forEach(q=>{ const k=q.stream+' › '+q.subject; bySub[k]=(bySub[k]||0)+1; });
  const subs = []; Object.keys(CC_SUBJ).forEach(st=>CC_SUBJ[st].forEach(su=>subs.push([st+' › '+su, bySub[st+' › '+su]||0])));
  const thin = subs.filter(x=>x[1]<10), empty = subs.filter(x=>!x[1]);
  const avg = att.length ? Math.round(att.reduce((a,b)=>a+(+b.score_pct||0),0)/att.length) : 0;
  const week = att.filter(a=>Date.now()-new Date(a.created_at)<7*864e5).length;
  const chk = (ok,t,fix)=>`<li class="${ok?'ok':'no'}"><span>${ok?'✓':'!'}</span><div>${t}${ok?'':` <a href="#" onclick="${fix};return false;">Fix</a>`}</div></li>`;
  const mx = Math.max(1,...subs.map(x=>x[1]));
  const lt = {}; leads.forEach(e=>{ const t=CL_TYPES[cuetLeadType(e)]||cuetLeadType(e); lt[t]=(lt[t]||0)+1; });
  return `
  <div class="admin-topbar"><h2>CUET Dashboard</h2><a class="btn btn-outline btn-sm" href="/cuet" target="_blank" rel="noopener">View CUET page ↗</a></div>
  <div class="cu-stats">
    <div><b>${cols.length}</b><span>Colleges accepting CUET</span></div>
    <div><b>${pub.length}</b><span>Live questions</span></div>
    <div><b>${State.cuetAttLoaded?att.length:'…'}</b><span>Tests taken${att.length>=500?' (latest 500)':''}</span></div>
    <div><b>${week}</b><span>Tests this week</span></div>
    <div><b>${avg}%</b><span>Average score</span></div>
    <div><b>${newL.length}</b><span>New leads</span></div>
  </div>
  <div class="editor-panel"><h3>Go-live checklist</h3><ul class="cu-chk">
    ${chk(!!cfg.live,'CUET page is live for Google',"State.adminSection='cuet';render()")}
    ${chk(cols.length>=5,`At least 5 colleges marked as accepting CUET (now ${cols.length})`,"State.adminSection='cuetcol';render()")}
    ${chk(!empty.length,empty.length?`${empty.length} subjects have no questions`:'Every subject has questions',"State.adminSection='cuetq';render()")}
    ${chk(!thin.length,thin.length?`${thin.length} subjects have fewer than 10 questions`:'Every subject has 10 or more questions',"State.adminSection='cuetq';render()")}
    ${chk(!newL.length,newL.length?`${newL.length} leads are waiting for a call`:'No lead is waiting',"State.adminSection='cuetl';render()")}
  </ul></div>
  <div class="editor-panel"><h3>Questions per subject</h3>
    <div class="cu-bars">${subs.map(([k,n])=>`<div class="r"><span>${esc(k)}</span><i><u style="width:${Math.round(n/mx*100)}%"></u></i><b class="${n<10?'lo':''}">${n}</b></div>`).join('')}</div>
  </div>
  <div class="editor-panel"><h3>Leads by type</h3>
    ${Object.keys(lt).length?`<div class="cu-bars">${Object.keys(lt).map(k=>`<div class="r"><span>${esc(k)}</span><i><u style="width:${Math.round(lt[k]/leads.length*100)}%"></u></i><b>${lt[k]}</b></div>`).join('')}</div>`:'<p class="cu-help">No leads yet.</p>'}
  </div>`;
}
function adminCuetResults(){
  const att = State.cuetAtt || [];
  if(!State.cuetAttLoaded) return '<div class="admin-topbar"><h2>Test results</h2></div><p class="cu-help">Loading…</p>';
  const by = {}; att.forEach(a=>{ const k=a.stream+' › '+a.subject; const o=by[k]=by[k]||{n:0,s:0}; o.n++; o.s+=(+a.score_pct||0); });
  const rows = Object.keys(by).sort((x,y)=>by[y].n-by[x].n);
  return `
  <div class="admin-topbar"><h2>Test results</h2><button class="btn btn-outline btn-sm" onclick="exportCuetAttempts()">⬇ Download CSV</button></div>
  <p class="cu-help">Every mock test submitted on the CUET page (latest 500). Students who were logged in are marked.</p>
  <div class="editor-panel"><h3>By subject</h3>
    ${rows.length?`<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Subject</th><th>Tests</th><th>Average score</th></tr></thead><tbody>${rows.map(k=>`<tr><td><strong>${esc(k)}</strong></td><td>${by[k].n}</td><td>${Math.round(by[k].s/by[k].n)}%</td></tr>`).join('')}</tbody></table></div>`:'<p class="cu-help">No tests taken yet.</p>'}
  </div>
  <div class="editor-panel"><h3>Recent tests</h3>
    <div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Date</th><th>Student</th><th>Subject</th><th>Score</th><th>Right / Wrong / Skipped</th></tr></thead><tbody>
    ${att.slice(0,100).map(a=>`<tr><td>${new Date(a.created_at).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short'})}</td><td>${esc(a.name||'Guest')}${a.user_id?' <span class="badge">Logged in</span>':''}</td><td><strong>${esc(a.subject)}</strong><br><small>${esc(a.stream)}</small></td><td>${a.score} <small>(${Math.round(a.score_pct)}%)</small></td><td>${a.correct} / ${a.wrong} / ${a.skipped} <small>of ${a.total}</small></td></tr>`).join('')||'<tr><td colspan="5" style="text-align:center;padding:30px;color:var(--slate-light);">No tests taken yet</td></tr>'}
    </tbody></table></div>
  </div>`;
}
function exportCuetAttempts(){
  const q = v => '"' + String(v==null?'':v).replace(/"/g,'""') + '"';
  const rows = [['Date','Name','Logged in','Stream','Subject','Score','Percent','Correct','Wrong','Skipped','Total']].concat((State.cuetAtt||[]).map(a=>[new Date(a.created_at).toISOString().slice(0,16).replace('T',' '),a.name||'',a.user_id?'Yes':'No',a.stream,a.subject,a.score,Math.round(a.score_pct),a.correct,a.wrong,a.skipped,a.total]));
  const blob = new Blob(['﻿'+rows.map(r=>r.map(q).join(',')).join('\n')],{type:'text/csv'});
  const l=document.createElement('a'); l.href=URL.createObjectURL(blob); l.download='cuet-test-results.csv'; l.click();
}
/* ================= CUET COLLEGES: bulk add + quick edit ================= */
const BK_TYPES = ['Private','Government','Deemed','State-Private','Foreign'];
const BK_COLS = ['College name','City','State','Type','Stream','Fee band','Fees (text)','Eligibility','Admission link'];
function bkParse(text){
  const t = String(text||'').replace(/\r/g,'');
  if(!t.trim()) return [];
  const delim = t.indexOf('\t') >= 0 ? '\t' : ',';
  const rows = []; let row = [], cur = '', q = false;
  for(let i = 0; i < t.length; i++){
    const ch = t[i];
    if(q){ if(ch === '"'){ if(t[i+1] === '"'){ cur += '"'; i++; } else q = false; } else cur += ch; }
    else if(ch === '"' && cur === '') q = true;
    else if(ch === delim){ row.push(cur.trim()); cur = ''; }
    else if(ch === '\n'){ row.push(cur.trim()); rows.push(row); row = []; cur = ''; }
    else cur += ch;
  }
  row.push(cur.trim()); rows.push(row);
  return rows.filter(r => r.some(Boolean));
}
function bkNorm(v, list, fixes){
  const k = String(v||'').trim().toLowerCase().replace(/[–—]/g,'-').replace(/\s+/g,' ');
  if(!k) return '';
  const hit = list.find(x => x.toLowerCase() === k);
  if(hit) return hit;
  if(fixes){ for(const [re, val] of fixes){ if(re.test(k)) return val; } }
  return null;
}
function bkCheck(text){
  let rows = bkParse(text);
  if(rows.length && /^(college|name|institute|university)/i.test(rows[0][0]||'')) rows = rows.slice(1);
  const seen = new Set((State.colleges||[]).map(c => (c.name+'|'+c.city).toLowerCase()));
  return rows.map(r => {
    const [name, city, state, type, stream, band, fees, elig, link] = r.concat(Array(9).fill('')).slice(0, 9);
    const errs = [];
    if(!name) errs.push('name missing');
    if(!city) errs.push('city missing');
    if(!state) errs.push('state missing');
    const T = bkNorm(type, BK_TYPES, [[/govt|government|central|public/, 'Government'], [/state.*private/, 'State-Private'], [/private/, 'Private']]);
    if(!type) errs.push('type missing'); else if(T === null) errs.push('type must be: ' + BK_TYPES.join(' / '));
    const S = bkNorm(stream, CC_STREAMS, [[/commerce/, 'CUET Commerce'], [/human|arts/, 'CUET Humanities'], [/science/, 'CUET Science']]);
    if(S === null) errs.push('stream must be Commerce / Humanities / Science');
    const B = bkNorm(band, CC_BANDS, [[/^(<|below|under).*1/, 'Below 1 Lakh'], [/^1.?-.?2/, '1-2 Lakh'], [/^2.?-.?4/, '2-4 Lakh'], [/^(>|above|over).*4/, 'Above 4 Lakh']]);
    if(B === null) errs.push('fee band must be: ' + CC_BANDS.join(' / '));
    if(link && !/^https?:\/\//i.test(link)) errs.push('link must start with https://');
    const key = (name+'|'+city).toLowerCase();
    let dup = false;
    if(name && city){ if(seen.has(key)) dup = true; else seen.add(key); }
    return { name, city, state, type: T||'', stream: S||'', band: B||'', fees, elig, link, errs, dup };
  });
}
function bkOnInput(el){ State.bulkText = el.value; State.bulkRows = null; }
function bkRun(){
  const ta = document.getElementById('bk-text');
  State.bulkText = ta ? ta.value : (State.bulkText||'');
  State.bulkRows = bkCheck(State.bulkText);
  if(!State.bulkRows.length) showToast('Paste some rows first');
  render();
}
function bkTemplate(){
  const q = v => '"' + v.replace(/"/g,'""') + '"';
  const csv = '﻿' + BK_COLS.map(q).join(',') + '\n';
  const blob = new Blob([csv], { type:'text/csv;charset=utf-8' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'cuet-colleges-template.csv';
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
async function bkImport(btn){
  const ok = (State.bulkRows||[]).filter(r => !r.errs.length && !r.dup);
  if(!ok.length){ showToast('Nothing to add'); return; }
  const pub = document.getElementById('bk-pub').checked;
  btn.disabled = true; btn.textContent = 'Adding…';
  const used = new Set(State.colleges.map(c => c.slug));
  const rows = ok.map(r => {
    let slug = slugify(r.name); if(used.has(slug)) slug = slugify(r.name + ' ' + r.city); let n = 2, base = slug; while(used.has(slug)) slug = base + '-' + (n++); used.add(slug);
    return { id: uid('col'), slug, name: r.name, city: r.city, state: r.state, country:'', type: r.type, established: null, rating: null,
      description:'', highlights:[], published: pub, abroad:false, online_degree:false, address:'', image_url:'', review_count:0, ranking:'',
      brochure_url:'', placement:'', admission_process:'', cuet_accepted:true,
      cuet_details:{ eligibility:r.elig||'', fees:r.fees||'', applyUrl:r.link||'', stream:r.stream, feeBand:r.band, materials:[] } };
  });
  let added = 0, failed = 0;
  for(let i = 0; i < rows.length; i += 50){
    const part = rows.slice(i, i + 50);
    const { error } = await sb.from('colleges').insert(part);
    if(error){ failed += part.length; continue; }
    added += part.length;
    part.forEach(c => State.colleges.push({ id:c.id, slug:c.slug, name:c.name, city:c.city, state:c.state, country:'', type:c.type, established:'', rating:0,
      description:'', highlights:[], published:c.published, abroad:false, onlineDegree:false, address:'', imageUrl:'', reviewCount:0, ranking:'', brochureUrl:'',
      placement:'', admissionProcess:'', cuetAccepted:true, cuetDetails:c.cuet_details, courses:[] }));
  }
  State.bulkRows = null; if(!failed) State.bulkText = '';
  showToast(failed ? (added + ' added, ' + failed + ' failed. Check and try again.') : (added + ' colleges added'));
  render();
}
async function bkQuickSave(btn){
  const trs = [...document.querySelectorAll('#bk-quick tr[data-id]')];
  const jobs = []; let bad = false;
  trs.forEach(tr => {
    const c = collegeById(tr.dataset.id); if(!c) return;
    const g = k => tr.querySelector('[data-k="' + k + '"]').value.trim();
    const link = g('applyUrl');
    if(!isHttpOrEmpty(link)){ bad = true; tr.querySelector('[data-k="applyUrl"]').style.borderColor = '#DC2626'; return; }
    const d0 = c.cuetDetails || {};
    const nd = Object.assign({}, d0, { stream:g('stream'), feeBand:g('feeBand'), fees:g('fees'), eligibility:g('eligibility'), applyUrl:link });
    if(JSON.stringify(nd) !== JSON.stringify(d0)) jobs.push({ c, nd });
  });
  if(bad){ showToast('Admission links must start with https://'); return; }
  if(!jobs.length){ showToast('No changes to save'); return; }
  btn.disabled = true; btn.textContent = 'Saving…';
  let fail = 0;
  await Promise.all(jobs.map(async j => {
    const { error } = await sb.from('colleges').update({ cuet_details: j.nd }).eq('id', j.c.id);
    if(error) fail++; else j.c.cuetDetails = j.nd;
  }));
  showToast(fail ? (fail + ' could not be saved. Try again.') : (jobs.length + ' colleges updated'));
  render();
}
function bkFilter(v){
  const k = v.trim().toLowerCase();
  document.querySelectorAll('#bk-quick tr[data-id]').forEach(tr => { tr.style.display = !k || tr.dataset.name.indexOf(k) >= 0 ? '' : 'none'; });
}
function adminCuetColleges(){
  const prev = State.bulkRows;
  const okN = prev ? prev.filter(r => !r.errs.length && !r.dup).length : 0;
  const list = State.colleges.filter(c => c.cuetAccepted).sort((a,b) => a.name.localeCompare(b.name));
  const sel = (arr, v, k) => `<select class="input" data-k="${k}"><option value="">—</option>${arr.map(x => `<option ${v===x?'selected':''}>${x}</option>`).join('')}</select>`;
  return `
  <div class="admin-topbar"><h2>CUET Colleges</h2></div>
  <div class="editor-panel">
    <h3>Add many colleges at once</h3>
    <p class="cu-help">Copy rows from Excel or Google Sheets and paste them below. One college per line, columns in this order:<br><strong>${BK_COLS.join(' · ')}</strong><br>
    Type: ${BK_TYPES.join(', ')}. Stream: Commerce, Humanities or Science. Fee band: ${CC_BANDS.join(', ')}. Name, city, state and type are required; the rest can be filled later. Colleges with the same name and city that already exist are skipped.</p>
    <textarea class="input" id="bk-text" rows="8" oninput="bkOnInput(this)" placeholder="Paste rows here (from Excel or Google Sheets)">${esc(State.bulkText||'')}</textarea>
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px;">
      <button class="btn btn-primary" onclick="bkRun()">Check rows</button>
      <button class="btn btn-outline" onclick="bkTemplate()">⬇ Download Excel template</button>
    </div>
    ${prev ? `
    <div class="admin-table-wrap" style="margin-top:16px;"><table class="admin-table">
      <thead><tr><th>#</th><th>College</th><th>City, State</th><th>Type</th><th>Stream</th><th>Fee band</th><th>Result</th></tr></thead>
      <tbody>${prev.map((r,i) => `<tr>
        <td>${i+1}</td><td><strong>${esc(r.name)}</strong></td><td>${esc(r.city)}, ${esc(r.state)}</td><td>${esc(r.type)}</td><td>${esc(r.stream)}</td><td>${esc(r.band)}</td>
        <td>${r.errs.length ? `<span style="color:#DC2626;">${esc(r.errs.join('; '))}</span>` : r.dup ? '<span style="color:#B45309;">Already exists, skipped</span>' : '<span style="color:#15803D;">OK</span>'}</td></tr>`).join('')}</tbody>
    </table></div>
    <div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap;margin-top:12px;">
      <label class="switch"><input type="checkbox" id="bk-pub" checked/> Publish immediately (shows on the website and CUET page)</label>
      <button class="btn btn-primary" ${okN ? '' : 'disabled'} onclick="bkImport(this)">Add ${okN} college${okN===1?'':'s'}</button>
    </div>
    <p class="cu-help" style="margin-top:8px;">Rows with a red message are not added. Fix them in the box above and press Check rows again. Rating and established year stay empty and are hidden on the website until you fill them in the college's Edit page.</p>` : ''}
  </div>
  <div class="editor-panel" style="margin-top:18px;">
    <h3>CUET colleges (${list.length})</h3>
    ${list.length ? `
    <input class="input" placeholder="Search college" oninput="bkFilter(this.value)" style="max-width:320px;margin-bottom:10px;"/>
    <div class="admin-table-wrap"><table class="admin-table" id="bk-quick">
      <thead><tr><th>College</th><th>Stream</th><th>Fee band</th><th>Fees (text)</th><th>Eligibility</th><th>Admission link</th><th></th></tr></thead>
      <tbody>${list.map(c => { const d = c.cuetDetails || {}; return `<tr data-id="${esc(c.id)}" data-name="${esc((c.name+' '+c.city).toLowerCase())}">
        <td><strong>${esc(c.name)}</strong><br><small style="color:var(--slate-light);">${esc(c.city)}, ${esc(c.state)} · ${c.published ? 'Published' : 'Unpublished'}</small></td>
        <td>${sel(CC_STREAMS, d.stream, 'stream')}</td>
        <td>${sel(CC_BANDS, d.feeBand, 'feeBand')}</td>
        <td><input class="input" data-k="fees" value="${esc(d.fees||'')}" placeholder="₹1.2 L / year"/></td>
        <td><input class="input" data-k="eligibility" value="${esc(d.eligibility||'')}" placeholder="CUET UG score"/></td>
        <td><input class="input" data-k="applyUrl" value="${esc(d.applyUrl||'')}" placeholder="https://"/></td>
        <td><button class="btn btn-outline btn-sm" onclick="editCollegeFromCuet('${esc(c.id)}')">Full edit</button></td></tr>`; }).join('')}</tbody>
    </table></div>
    <button class="btn btn-primary" style="margin-top:12px;" onclick="bkQuickSave(this)">Save changes</button>` : '<p class="cu-help">No college is marked as accepting CUET yet. Add some above.</p>'}
  </div>`;
}


/* ================= CUET QUESTIONS (online mock tests) ================= */
const CQ_COLS = ['Stream','Subject','Chapter','Topic (optional)','Question','Option A','Option B','Option C','Option D','Correct (A/B/C/D)','Explanation (optional)'];
function cqStream(v){
  const k = String(v||'').trim().toLowerCase();
  if(!k) return null;
  const hit = Object.keys(CC_SUBJ).find(x => x.toLowerCase() === k);
  if(hit) return hit;
  if(/human|arts/.test(k)) return 'Arts';
  if(/commerce/.test(k)) return 'Commerce';
  if(/science/.test(k)) return 'Science';
  if(/general|language/.test(k)) return 'General & Languages';
  return null;
}
async function cqLoad(){
  try{
    const r = await sb.from('cuet_questions').select('id,stream,subject,chapter,topic,question,options,answer,explanation,published').order('stream').order('subject').order('chapter').limit(3000);
    State.cuetQ = r.data || [];
    const a = await sb.from('cuet_attempts').select('id', { count:'exact', head:true });
    State.cuetAttempts = a.count || 0;
  }catch(e){ State.cuetQ = State.cuetQ || []; }
  if(State.adminSection === 'cuetq') render();
}
function cqCheck(text){
  let rows = bkParse(text);
  if(rows.length && /^stream/i.test(rows[0][0]||'')) rows = rows.slice(1);
  const have = new Set((State.cuetQ||[]).map(q => (q.stream+'|'+q.subject+'|'+q.question).toLowerCase()));
  return rows.map(r => {
    const [stream, subject, chapter, topic, question, a, b, c, d, correct, expl] = r.concat(Array(11).fill('')).slice(0, 11);
    const errs = [];
    const S = cqStream(stream);
    if(!S) errs.push('stream must be Commerce / Arts / Science / General & Languages');
    let subj = '';
    if(S){ subj = CC_SUBJ[S].find(x => x.toLowerCase() === String(subject||'').trim().toLowerCase()) || ''; if(!subj) errs.push('subject for ' + S + ' must be: ' + CC_SUBJ[S].join(' / ')); }
    if(!chapter) errs.push('chapter missing');
    if(!question) errs.push('question missing');
    const opts = [a,b,c,d];
    if(opts.some(x => !x)) errs.push('all 4 options needed');
    const k = String(correct||'').trim().toUpperCase();
    const ans = 'ABCD'.indexOf(k) >= 0 && k.length === 1 ? 'ABCD'.indexOf(k) : (/^[1-4]$/.test(k) ? +k - 1 : -1);
    if(ans < 0) errs.push('correct must be A, B, C or D');
    const key = (S+'|'+subj+'|'+question).toLowerCase();
    let dup = false;
    if(!errs.length){ if(have.has(key)) dup = true; else have.add(key); }
    return { stream:S||String(stream||''), subject:subj||String(subject||''), chapter, topic:topic||'', question, opts, ans, expl:expl||'', errs, dup };
  });
}
function cqOnInput(el){ State.cqText = el.value; State.cqRows = null; }
function cqRun(){
  const ta = document.getElementById('cq-text');
  State.cqText = ta ? ta.value : (State.cqText||'');
  State.cqRows = cqCheck(State.cqText);
  if(!State.cqRows.length) showToast('Paste some rows first');
  render();
}
function cqTemplate(){
  const q = v => '"' + v.replace(/"/g,'""') + '"';
  const blob = new Blob(['﻿' + CQ_COLS.map(q).join(',') + '\n'], { type:'text/csv;charset=utf-8' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'cuet-questions-template.csv';
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
async function cqImport(btn){
  const ok = (State.cqRows||[]).filter(r => !r.errs.length && !r.dup);
  if(!ok.length){ showToast('Nothing to add'); return; }
  btn.disabled = true; btn.textContent = 'Adding…';
  let added = 0, failed = 0;
  for(let i = 0; i < ok.length; i += 100){
    const part = ok.slice(i, i + 100).map(r => ({ stream:r.stream, subject:r.subject, chapter:r.chapter, topic:r.topic, question:r.question, options:r.opts, answer:r.ans, explanation:r.expl, published:true }));
    const { error } = await sb.from('cuet_questions').insert(part);
    if(error) failed += part.length; else added += part.length;
  }
  State.cqRows = null; if(!failed) State.cqText = '';
  showToast(failed ? (added + ' added, ' + failed + ' failed. Check and try again.') : (added + ' questions added'));
  await cqLoad(); render();
}
async function cqDelete(id){
  if(!confirm('Delete this question?')) return;
  const { error } = await sb.from('cuet_questions').delete().eq('id', id);
  if(error){ showToast('Could not delete'); return; }
  State.cuetQ = (State.cuetQ||[]).filter(q => q.id !== id); render();
}
async function cqToggle(id){
  const q = (State.cuetQ||[]).find(x => x.id === id); if(!q) return;
  const { error } = await sb.from('cuet_questions').update({ published: !q.published }).eq('id', id);
  if(error){ showToast('Could not update'); return; }
  q.published = !q.published; render();
}
function adminCuetQuestions(){
  const prev = State.cqRows, all = State.cuetQ || [];
  const okN = prev ? prev.filter(r => !r.errs.length && !r.dup).length : 0;
  const fs = State.cqFilter || '';
  const groups = {};
  all.forEach(q => { const k = q.stream + ' › ' + q.subject; (groups[k] = groups[k] || {}); groups[k][q.chapter||'—'] = (groups[k][q.chapter||'—']||0) + 1; });
  const shown = all.filter(q => !fs || (q.stream + ' › ' + q.subject) === fs).slice(0, 100);
  return `
  <div class="admin-topbar"><h2>CUET Questions</h2></div>
  <p class="cu-help">These questions power the online mock tests on the CUET page: students answer one by one, get their rank among all students and a chapter-wise weak-area report. Students who took a test so far: <strong>${State.cuetAttempts||0}</strong>. Marking: +5 for a correct answer, −1 for a wrong one, 0 if skipped.</p>
  <div class="editor-panel">
    <h3>Add questions</h3>
    <p class="cu-help">Copy rows from Excel or Google Sheets and paste them below. One question per line, columns in this order:<br><strong>${CQ_COLS.join(' · ')}</strong><br>
    Stream: Commerce, Arts, Science or General &amp; Languages. Subject must match the stream (e.g. Science: ${CC_SUBJ.Science.join(', ')}). Chapter is required, because the student's weak-area report is made from it. Only add questions you have the right to use (your own, or from a source that allows it).</p>
    <textarea class="input" id="cq-text" rows="8" oninput="cqOnInput(this)" placeholder="Paste rows here (from Excel or Google Sheets)">${esc(State.cqText||'')}</textarea>
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px;">
      <button class="btn btn-primary" onclick="cqRun()">Check rows</button>
      <button class="btn btn-outline" onclick="cqTemplate()">⬇ Download Excel template</button>
    </div>
    ${prev ? `
    <div class="admin-table-wrap" style="margin-top:16px;"><table class="admin-table">
      <thead><tr><th>#</th><th>Stream › Subject</th><th>Chapter</th><th>Question</th><th>Answer</th><th>Result</th></tr></thead>
      <tbody>${prev.map((r,i) => `<tr><td>${i+1}</td><td>${esc(r.stream)} › ${esc(r.subject)}</td><td>${esc(r.chapter)}</td><td style="max-width:320px;">${esc(r.question)}</td><td>${r.ans>=0 ? 'ABCD'[r.ans] : ''}</td>
        <td>${r.errs.length ? `<span style="color:#DC2626;">${esc(r.errs.join('; '))}</span>` : r.dup ? '<span style="color:#B45309;">Already exists, skipped</span>' : '<span style="color:#15803D;">OK</span>'}</td></tr>`).join('')}</tbody>
    </table></div>
    <div style="margin-top:12px;"><button class="btn btn-primary" ${okN ? '' : 'disabled'} onclick="cqImport(this)">Add ${okN} question${okN===1?'':'s'}</button></div>` : ''}
  </div>
  <div class="editor-panel" style="margin-top:18px;">
    <h3>Question bank (${all.length})</h3>
    ${all.length ? `
    <div class="admin-table-wrap"><table class="admin-table">
      <thead><tr><th>Stream › Subject</th><th>Chapter (questions)</th></tr></thead>
      <tbody>${Object.keys(groups).map(k => `<tr><td><strong>${esc(k)}</strong><br><small>${Object.values(groups[k]).reduce((a,b)=>a+b,0)} questions</small></td><td style="font-size:12.5px;">${Object.keys(groups[k]).map(ch => esc(ch) + ' (' + groups[k][ch] + ')').join(' · ')}</td></tr>`).join('')}</tbody>
    </table></div>
    <div class="admin-toolbar" style="margin-top:14px;"><select onchange="State.cqFilter=this.value;render();"><option value="">All subjects</option>${Object.keys(groups).map(k => `<option value="${esc(k)}" ${fs===k?'selected':''}>${esc(k)}</option>`).join('')}</select></div>
    <div class="admin-table-wrap"><table class="admin-table">
      <thead><tr><th>Question</th><th>Chapter</th><th>Answer</th><th></th></tr></thead>
      <tbody>${shown.map(q => `<tr><td style="max-width:360px;">${esc(q.question)}${q.published ? '' : ' <span class="badge unpub">Hidden</span>'}</td><td>${esc(q.chapter)}${q.topic ? '<br><small>' + esc(q.topic) + '</small>' : ''}</td><td>${'ABCD'[q.answer]}</td>
        <td style="white-space:nowrap;"><button class="btn btn-outline btn-sm" onclick="cqToggle('${esc(q.id)}')">${q.published ? 'Hide' : 'Show'}</button> <button class="btn btn-outline btn-sm" onclick="cqDelete('${esc(q.id)}')">Delete</button></td></tr>`).join('')}</tbody>
    </table></div>
    ${all.length > shown.length && !fs ? '<p class="cu-help">Showing the first 100. Pick a subject above to see its questions.</p>' : ''}` : '<p class="cu-help">No questions yet. Add some above and the online test appears on the CUET page for that subject.</p>'}
  </div>`;
}

function adminCuet(){
  const c = cuetCfg();
  const colleges = State.colleges.slice().sort((a,b) => a.name.localeCompare(b.name));
  const marked = colleges.filter(x => x.cuetAccepted).length;
  const pts = (c.homePoints && c.homePoints.length) ? c.homePoints : CUET_DEFAULTS.homePoints;
  return `
  <div class="admin-topbar"><h2>CUET Page</h2><a class="btn btn-outline btn-sm" href="/cuet" target="_blank" rel="noopener">View page ↗</a></div>
  <div class="editor-panel">
    <h3>Page status</h3>
    <label class="switch"><input type="checkbox" id="cu-live" ${c.live?'checked':''}/> Live: allow Google to index /cuet</label>
    <p class="cu-help">Off means the page works for visitors but Google is asked not to index it. Turn this on only after at least one published college is marked as accepting CUET and its details are checked.</p>
    <div class="form-grid">
      <div class="field"><label>Year shown on homepage card</label><input class="input" id="cu-year" value="${esc(c.year||'2027')}" placeholder="2027"/></div>
      <div class="field"><label>Homepage card tag</label><input class="input" id="cu-tag" value="${esc(c.homeTag||'')}"/></div>
    </div>
  </div>
  <div class="editor-panel">
    <h3>Homepage card points</h3>
    ${cuRowsBlock('points', pts.map(p => ({ text:p })))}
  </div>
  <div class="editor-panel">
    <h3>Colleges accepting CUET (${marked} marked)</h3>
    <p class="cu-help">Tick a college to list it on the CUET page. Only published colleges appear there. Use Edit details to add its eligibility, fees, official link and study material. Save any unsaved page changes first, because Edit details opens the college form.</p>
    <div class="admin-table-wrap"><table class="admin-table">
      <thead><tr><th>College</th><th>Location</th><th>Accepts CUET</th><th></th></tr></thead>
      <tbody>${colleges.map(x => `<tr>
        <td><strong>${esc(x.name)}</strong>${x.published ? '' : ' <span class="badge unpub">Unpublished</span>'}</td>
        <td>${esc(x.city)}, ${esc(x.abroad ? (x.country||x.state) : x.state)}</td>
        <td><input type="checkbox" aria-label="${esc(x.name)} accepts CUET" ${x.cuetAccepted?'checked':''} onchange="setCollegeCuet('${x.id}', this.checked)"/></td>
        <td><button class="btn btn-outline btn-sm" onclick="editCollegeFromCuet('${x.id}')">Edit details</button></td>
      </tr>`).join('') || `<tr><td colspan="4" style="text-align:center;padding:30px;color:var(--slate-light);">No colleges yet.</td></tr>`}</tbody>
    </table></div>
  </div>
  <div class="editor-panel">
    <h3>Free study material</h3>
    <p class="cu-help">Subject-wise free notes, mock tests and books are now added in <a href="#" onclick="State.adminSection='cuetc';render();return false;"><strong>📚 CUET Content</strong></a> (you can upload PDF files there). Older links already saved here are kept.</p>
    <div id="cu-mats" class="cu-list" hidden>${(c.materials||[]).map(r => cuRowHTML('mats', r)).join('')}</div>
  </div>
  <div class="editor-panel">
    <h3>FAQs</h3>
    ${cuRowsBlock('faq', c.faq || [])}
  </div>
  <div class="editor-panel">
    <h3>Student experiences</h3>
    <label class="switch"><input type="checkbox" id="cu-verified" ${c.testimonials && c.testimonials.verified ? 'checked' : ''}/> Show this section on the page</label>
    <p class="cu-help">Tick only after you have written permission from each student. Nothing placeholder-like is ever shown as a real review.</p>
    ${cuRowsBlock('test', (c.testimonials && c.testimonials.items) || [])}
  </div>
  <button class="btn btn-primary" data-label="Save CUET page" onclick="this.disabled=true;this.textContent='Saving...';saveCuetSettings(this)">Save CUET page</button>`;
}
async function saveCuetSettings(btn){
  const mats = cuCollect('mats').filter(o => o.title).map(o => ({ title:o.title, desc:o.desc||'', type:o.type||'', url:o.url||'' }));
  if(mats.some(m => !isHttpOrEmpty(m.url))){ showToast('Study material links must start with https://'); resetBtn(btn); return; }
  const cfg = {
    live: document.getElementById('cu-live').checked,
    year: document.getElementById('cu-year').value.trim() || '2027',
    homeTag: document.getElementById('cu-tag').value.trim() || 'Exampoll CUET Guide',
    homePoints: cuCollect('points').map(o => o.text).filter(Boolean),
    faq: cuCollect('faq').filter(o => o.q && o.a).map(o => ({ q:o.q, a:o.a })),
    materials: mats,
    testimonials: {
      verified: document.getElementById('cu-verified').checked,
      items: cuCollect('test').filter(o => o.quote).map(o => ({ quote:o.quote, name:o.name||'', course:o.course||'' }))
    }
  };
  if(cfg.live && !State.colleges.some(c => c.cuetAccepted && c.published)){
    if(!confirm('No published college is marked as accepting CUET, so the page will say that colleges are being added. Save anyway?')){ resetBtn(btn); return; }
  }
  const ok = await saveSetting('cuet_config', JSON.stringify(cfg));
  if(ok){ State.cuetConfig = Object.assign({}, CUET_DEFAULTS, cfg); showToast('CUET page saved'); render(); }
  else resetBtn(btn);
}
async function setCollegeCuet(id, on){
  const c = collegeById(id);
  if(!c) return;
  const before = c.cuetAccepted;
  c.cuetAccepted = on;
  try{
    const { error } = await sb.from('colleges').update({ cuet_accepted: on }).eq('id', id);
    if(error) throw error;
    showToast(on ? 'Marked as accepting CUET' : 'Removed from the CUET page');
  }catch(e){
    c.cuetAccepted = before;
    showToast('Could not save. Check your connection and try again.');
    render();
  }
}
function editCollegeFromCuet(id){ State.adminSection = 'colleges'; editCollege(id); }

function adminCollegeCuetBlock(draft){
  const d = draft.cuetDetails || {};
  const mats = Array.isArray(d.materials) ? d.materials : [];
  return `
  <div class="editor-panel">
    <h3>CUET details</h3>
    <label class="switch"><input type="checkbox" id="f-cuet-acc" ${draft.cuetAccepted?'checked':''}/> This college accepts CUET scores (list it on the CUET page)</label>
    <div class="form-grid" style="margin-top:14px;">
      <div class="field full"><label>CUET eligibility (short text)</label><input class="input" id="f-cuet-elig" value="${esc(d.eligibility||'')}" placeholder="e.g. CUET UG score; Class 12 pass"/></div>
      <div class="field"><label>Fees (short text shown on card)</label><input class="input" id="f-cuet-fees" value="${esc(d.fees||'')}" placeholder="e.g. ₹1.2 L per year"/></div>
      <div class="field"><label>Official admission link</label><input class="input" id="f-cuet-url" value="${esc(d.applyUrl||'')}" placeholder="https://..."/></div>
      <div class="field"><label>CUET stream (for the CUET page filters)</label><select class="input" id="f-cuet-stream"><option value="">Select stream</option>${CC_STREAMS.map(x => `<option ${d.stream===x?'selected':''}>${x}</option>`).join('')}</select></div>
      <div class="field"><label>Yearly fee band</label><select class="input" id="f-cuet-band"><option value="">Select fee band</option>${CC_BANDS.map(x => `<option ${d.feeBand===x?'selected':''}>${x}</option>`).join('')}</select></div>
    </div>
    <h4 style="margin:16px 0 8px;">Free study material for this college</h4>
    ${cuRowsBlock('cmats', mats)}
  </div>`;
}
function readCollegeCuet(){
  const applyUrl = document.getElementById('f-cuet-url').value.trim();
  if(!isHttpOrEmpty(applyUrl)){ showToast('Official admission link must start with https://'); return null; }
  const mats = cuCollect('cmats').filter(o => o.title);
  if(mats.some(m => !isHttpOrEmpty(m.url))){ showToast('Study material links must start with https://'); return null; }
  return {
    accepted: document.getElementById('f-cuet-acc').checked,
    details: {
      eligibility: document.getElementById('f-cuet-elig').value.trim(),
      fees: document.getElementById('f-cuet-fees').value.trim(),
      applyUrl,
      stream: document.getElementById('f-cuet-stream').value,
      feeBand: document.getElementById('f-cuet-band').value,
      materials: mats.map(m => ({ title:m.title, type:m.type||'', url:m.url||'' }))
    }
  };
}


/* ---- Admin: CUET Content (free notes, mock tests, books with PDF upload) ---- */
const CC_STREAMS = ['CUET Commerce','CUET Humanities','CUET Science'];
const CC_BANDS = ['Below 1 Lakh','1-2 Lakh','2-4 Lakh','Above 4 Lakh'];
const CC_SUBJ = {
  'Commerce':['Accountancy','Business Studies','Economics','Mathematics'],
  'Arts':['History','Political Science','Geography','Psychology','Sociology'],
  'Science':['Physics','Chemistry','Mathematics','Biology'],
  'General & Languages':['General Test','English','Hindi']
};
const CC_KINDS = {
  free:  { label:'Free notes and practice sets', add:'+ Add free file', typeOpts:['Notes','Practice Set','Formula Sheet','Other'], pdf:true },
  tests: { label:'Mock tests (PDF)', add:'+ Add mock test', pdf:true },
  books: { label:'Books (home delivery)', add:'+ Add book', pdf:false }
};
function ccContent(){ const c = State.cuetContent || {}; return { free:c.free||[], tests:c.tests||[], books:c.books||[] }; }
function ccRowHTML(kind, v){
  v = v || {};
  const k = CC_KINDS[kind];
  const sOpts = '<option value="">Stream</option>' + Object.keys(CC_SUBJ).map(x => `<option ${v.s===x?'selected':''}>${esc(x)}</option>`).join('');
  const subs = v.s && CC_SUBJ[v.s] ? CC_SUBJ[v.s] : [];
  const bOpts = '<option value="">Subject</option>' + subs.map(x => `<option ${v.sub===x?'selected':''}>${esc(x)}</option>`).join('');
  let extra = '';
  if(kind==='free') extra = `<select class="input cc-f" data-k="type" aria-label="Type">${k.typeOpts.map(x => `<option ${v.type===x?'selected':''}>${x}</option>`).join('')}</select>`;
  if(kind==='tests') extra = `<input class="input cc-f cc-n" data-k="q" type="number" min="1" placeholder="Questions" aria-label="Questions" value="${esc(v.q||50)}"/><input class="input cc-f cc-n" data-k="m" type="number" min="1" placeholder="Minutes" aria-label="Minutes" value="${esc(v.m||60)}"/>`;
  if(kind==='books') extra = `<input class="input cc-f" data-k="lang" placeholder="Language (e.g. English)" aria-label="Language" value="${esc(v.lang||'English')}"/>
    <input class="input cc-f cc-n" data-k="price" type="number" min="1" placeholder="Price ₹" aria-label="Selling price in rupees" value="${esc(v.price||'')}"/>
    <input class="input cc-f cc-n" data-k="mrp" type="number" min="1" placeholder="MRP ₹" aria-label="Printed price (MRP) in rupees" value="${esc(v.mrp||'')}"/>
    <input class="input cc-f cc-n" data-k="pages" type="number" min="1" placeholder="Pages" aria-label="Number of pages" value="${esc(v.pages||'')}"/>
    <input class="input cc-f" data-k="edition" placeholder="Edition (e.g. 2027)" aria-label="Edition" value="${esc(v.edition||'2027')}"/>
    <input class="input cc-f" data-k="binding" placeholder="Binding (e.g. Paperback)" aria-label="Binding" value="${esc(v.binding||'Paperback')}"/>
    <textarea class="input cc-f cc-wide" data-k="about" rows="2" placeholder="Short description (shows on the book page and in Google)" aria-label="Description">${esc(v.about||'')}</textarea>
    <textarea class="input cc-f cc-wide" data-k="inside" rows="3" placeholder="What is inside (one point per line)" aria-label="What is inside">${esc(v.inside||'')}</textarea>`;
  const file = k.pdf ? `<input class="input cc-f cc-url" data-k="url" placeholder="PDF link (https://) or use Upload" aria-label="PDF link" value="${esc(v.url||'')}"/><label class="btn btn-outline btn-sm cc-up">Upload PDF<input type="file" accept="application/pdf" hidden onchange="ccUpload(this)"/></label>` : '';
  const ansf = kind==='tests' ? `<input class="input cc-f cc-url" data-k="ans" placeholder="Answer key PDF link (optional)" aria-label="Answer key PDF link" value="${esc(v.ans||'')}"/><label class="btn btn-outline btn-sm cc-up">Upload answer key<input type="file" accept="application/pdf" hidden data-target="ans" onchange="ccUpload(this)"/></label>` : '';
  return `<div class="cc-row" data-ccrow>
    <input class="input cc-f cc-t" data-k="title" placeholder="Title (e.g. CUET Physics Notes)" aria-label="Title" value="${esc(v.title||'')}"/>
    <select class="input cc-f" data-k="s" aria-label="Stream" onchange="ccStream(this)">${sOpts}</select>
    <select class="input cc-f" data-k="sub" aria-label="Subject">${bOpts}</select>
    ${extra}${file}${ansf}
    <button type="button" class="mini-x" onclick="this.closest('[data-ccrow]').remove()" aria-label="Remove row">✕</button>
  </div>`;
}
function ccStream(sel){
  const row = sel.closest('[data-ccrow]'), sub = row.querySelector('[data-k="sub"]');
  const subs = CC_SUBJ[sel.value] || [];
  sub.innerHTML = '<option value="">Subject</option>' + subs.map(x => `<option>${esc(x)}</option>`).join('');
}
function ccAdd(kind){
  const w = document.getElementById('cc-' + kind);
  w.insertAdjacentHTML('beforeend', ccRowHTML(kind, {}));
  const f = w.lastElementChild.querySelector('.cc-f'); if(f) f.focus();
}
async function ccUpload(input){
  const file = input.files && input.files[0]; if(!file) return;
  if(!/\.pdf$/i.test(file.name) && file.type!=='application/pdf'){ showToast('Only PDF files can be uploaded.'); input.value=''; return; }
  if(file.size > 20*1024*1024){ showToast('File is too large. Keep it under 20 MB.'); input.value=''; return; }
  const lab = input.closest('.cc-up'), old = lab.firstChild.textContent;
  lab.firstChild.textContent = 'Uploading…';
  try{
    const path = `cuet/${Date.now()}_${(file.name.replace(/[^a-zA-Z0-9._-]/g,'')||'file.pdf')}`;
    const { error } = await sb.storage.from('college-brochures').upload(path, file, { upsert:true, contentType:'application/pdf' });
    if(error) throw error;
    const { data } = sb.storage.from('college-brochures').getPublicUrl(path);
    input.closest('[data-ccrow]').querySelector('[data-k="' + (input.dataset.target||'url') + '"]').value = data.publicUrl;
    showToast('PDF uploaded. Now press Save.');
  }catch(err){ showToast(/row-level security|not allowed|403|401|JWT/i.test((err&&err.message)||'') ? 'Upload failed: please log in as admin again and retry.' : 'Upload failed: ' + ((err && err.message) || 'please try again')); }
  lab.firstChild.textContent = old; input.value = '';
}
function ccCollect(kind){
  return [...document.querySelectorAll('#cc-' + kind + ' [data-ccrow]')].map(r => {
    const o = {}; r.querySelectorAll('.cc-f').forEach(i => o[i.dataset.k] = i.value.trim()); return o;
  }).filter(o => Object.values(o).some(Boolean));
}
function adminCuetContent(){
  const c = ccContent();
  const panel = (kind, help) => `<div class="editor-panel"><h3>${CC_KINDS[kind].label} (${c[kind].length})</h3><p class="cu-help">${help}</p>
    <div id="cc-${kind}" class="cc-list">${c[kind].map(r => ccRowHTML(kind, r)).join('')}</div>
    <button type="button" class="btn btn-outline btn-sm" onclick="ccAdd('${kind}')">${CC_KINDS[kind].add}</button></div>`;
  return `
  <div class="admin-topbar"><h2>CUET Content</h2><a class="btn btn-outline btn-sm" href="/cuet" target="_blank" rel="noopener">View page ↗</a></div>
  <p class="cu-help" style="margin-top:0;">Everything here shows on the CUET page under its stream and subject. Upload a PDF or paste a link. Colleges are added from <strong>Colleges</strong> (tick "accepts CUET" and fill the CUET details).</p>
  ${panel('free','Students download these for free. Each row needs a title, stream, subject and a PDF.')}
  ${panel('tests','Mock test PDFs students download. Add the number of questions and the time. You can also upload an answer key PDF (optional): students will see an "Answer key" button next to Download PDF.')}
  ${panel('books','Books students can order for home delivery. Each book gets its own page on /cuet-books with this price, MRP and description. Orders come on WhatsApp.')}
  <button class="btn btn-primary" data-label="Save CUET content" onclick="this.disabled=true;this.textContent='Saving...';saveCuetContent(this)">Save CUET content</button>`;
}
async function saveCuetContent(btn){
  const out = { free:[], tests:[], books:[] };
  for(const kind of ['free','tests','books']){
    const rows = ccCollect(kind);
    for(const r of rows){
      if(!r.title || !r.s || !r.sub){ showToast('Every row needs a title, stream and subject'); resetBtn(btn); return; }
      if(kind==='books' && !(parseInt(r.price,10) > 0)){ showToast('"' + r.title + '" needs a price'); resetBtn(btn); return; }
      if(kind==='books' && r.mrp && parseInt(r.mrp,10) < parseInt(r.price,10)){ showToast('"' + r.title + '": MRP cannot be lower than the price'); resetBtn(btn); return; }
      if(CC_KINDS[kind].pdf){
        if(!r.url){ showToast('"' + r.title + '" needs a PDF (upload or link)'); resetBtn(btn); return; }
        if(!isHttpOrEmpty(r.url)){ showToast('PDF links must start with https://'); resetBtn(btn); return; }
        if(kind==='tests' && !isHttpOrEmpty(r.ans)){ showToast('Answer key link must start with https://'); resetBtn(btn); return; }
      }
    }
    out[kind] = rows.map(r => {
      const o = { id:'cc_' + Date.now().toString(36) + Math.random().toString(36).slice(2,6), title:r.title, s:r.s, sub:r.sub };
      if(kind==='free'){ o.type = r.type||'Notes'; o.url = r.url; }
      if(kind==='tests'){ o.q = parseInt(r.q,10)||50; o.m = parseInt(r.m,10)||60; o.url = r.url; if(r.ans) o.ans = r.ans; }
      if(kind==='books'){ o.lang = r.lang||'English'; o.price = parseInt(r.price,10)||0; o.mrp = parseInt(r.mrp,10)||0; o.pages = parseInt(r.pages,10)||0; o.edition = r.edition||''; o.binding = r.binding||''; o.about = r.about||''; o.inside = r.inside||'';
        o.id = 'b-' + (r.title||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60); }
      return o;
    });
  }
  const ok = await saveSetting('cuet_content', JSON.stringify(out));
  if(ok){ State.cuetContent = out; showToast('CUET content saved'); render(); }
  else resetBtn(btn);
}

/* ---- Admin: Courses ---- */
function adminCourses(){
  if(State.adminEditingCourse !== null) return adminCourseEditor(State.adminEditingCourse);
  return `
  <div class="admin-topbar"><h2>Courses</h2><button class="btn btn-primary" onclick="startNewCourse()">+ Add Course</button></div>
  <div class="admin-table-wrap">
    <table class="admin-table">
      <thead><tr><th>Course</th><th>Level</th><th>Typical Duration</th><th>Colleges offering</th><th></th></tr></thead>
      <tbody>
      ${State.catalog.map(c=>`<tr>
        <td><strong>${esc(c.name)}</strong></td>
        <td>${esc(c.level)}</td>
        <td>${esc(c.duration)}</td>
        <td>${collegesForCourse(c.id).length}</td>
        <td><div class="row-actions">
          <button class="btn btn-outline btn-sm" onclick="editCourse('${c.id}')">Edit</button>
          <button class="btn btn-danger btn-sm" onclick="deleteCourse('${c.id}')">Delete</button>
        </div></td>
      </tr>`).join('')}
      </tbody>
    </table>
  </div>`;
}
function startNewCourse(){ State.adminEditingCourse = { id:null, name:'', level:'UG', duration:'' }; render(); }
function editCourse(id){ State.adminEditingCourse = JSON.parse(JSON.stringify(State.catalog.find(c=>c.id===id))); render(); }
async function deleteCourse(id){
  const inUse = State.colleges.some(c=>c.courses.some(x=>x.courseId===id));
  if(inUse && !confirm('This course is assigned to one or more colleges. Delete it anyway? It will be removed from those colleges too.')) return;
  if(!inUse && !confirm('Delete this course?')) return;
  await deleteCourseRow(id);
  State.catalog = State.catalog.filter(c=>c.id!==id);
  State.colleges.forEach(c=>{ c.courses = c.courses.filter(x=>x.courseId!==id); });
  render(); showToast('Course deleted');
}
function adminCourseEditor(draft){
  const isNew = !draft.id;
  return `
  <div class="admin-topbar"><h2>${isNew?'Add Course':'Edit Course'}</h2><button class="btn btn-ghost" onclick="State.adminEditingCourse=null;render();">← Back to list</button></div>
  <div class="editor-panel">
    <div class="form-grid">
      <div class="field full"><label>Course Name</label><input class="input" id="fc-name" value="${esc(draft.name)}" placeholder="e.g. MBA"/></div>
      <div class="field"><label>Level</label><select id="fc-level"><option ${draft.level==='UG'?'selected':''}>UG</option><option ${draft.level==='PG'?'selected':''}>PG</option><option ${draft.level==='Diploma'?'selected':''}>Diploma</option></select></div>
      <div class="field"><label>Typical Duration</label><input class="input" id="fc-duration" value="${esc(draft.duration)}" placeholder="e.g. 2 Years"/></div>
    </div>
  </div>
  <div style="display:flex;gap:10px;">
    <button class="btn btn-primary" onclick="this.disabled=true;this.textContent='Saving...';saveCourseDraft(${isNew})">Save Course</button>
    <button class="btn btn-outline" onclick="State.adminEditingCourse=null;render();">Cancel</button>
  </div>
  <p style="color:var(--slate);font-size:13px;margin-top:14px;max-width:480px;">To assign this course to a college with a specific fee, open the college in <strong>Colleges → Edit</strong> and add it under Courses &amp; Fees.</p>`;
}
async function saveCourseDraft(isNew){
  const name = document.getElementById('fc-name').value.trim();
  if(!name){ showToast('Course name is required'); return; }
  const draft = State.adminEditingCourse;
  const obj = { id: draft.id || uid('crs'), name, level: document.getElementById('fc-level').value, duration: document.getElementById('fc-duration').value.trim() };
  if(isNew) State.catalog.push(obj);
  else State.catalog = State.catalog.map(c=>c.id===obj.id?obj:c);
  await saveCatalog();
  State.adminEditingCourse = null;
  render();
  showToast(isNew?'Course added':'Course updated');
}

/* ---- Admin: Site Settings ---- */
function adminSettings(){
  return `
  <div class="admin-topbar"><h2>Site Settings</h2></div>
  <div class="editor-panel">
    <div class="form-grid">
      <div class="field full">
        <label>"Students Guided" stat (shown on the "Why Choose Exampoll?" section)</label>
        <input class="input" id="s-students-guided" value="${esc(State.settings.studentsGuided||'10,000+')}" placeholder="e.g. 10,000+"/>
        <p style="font-size:12px;color:var(--slate-light);margin-top:6px;">This one is a marketing figure you set manually. "Colleges & Universities" and "Study Destinations" update automatically from your actual data.</p>
      </div>
    </div>
  </div>
  <button class="btn btn-primary" onclick="saveSiteSettings()">Save Settings</button>`;
}
async function saveSiteSettings(){
  const val = document.getElementById('s-students-guided').value.trim() || '10,000+';
  State.settings.studentsGuided = val;
  const ok = await saveSetting('students_guided', val);
  if(ok) showToast('Settings saved');
  render();
}

/* ---- Admin: Blogs ---- */
function adminBlogs(){
  if(State.adminEditingBlog) return adminBlogEditor(State.adminEditingBlog);
  return `
  <div class="admin-topbar"><h2>Blogs</h2><button class="btn btn-primary btn-sm" onclick="startNewBlog()">+ New Post</button></div>
  <div class="admin-table-wrap">
    <table class="admin-table">
      <thead><tr><th>Title</th><th>Status</th><th>Date</th><th></th></tr></thead>
      <tbody>
      ${State.blogs.map(b=>`<tr>
        <td><strong>${esc(b.title)}</strong></td>
        <td><span class="badge ${b.published?'Converted':'Closed'}">${b.published?'Published':'Draft'}</span></td>
        <td>${new Date(b.date).toLocaleDateString('en-IN')}</td>
        <td><div class="row-actions">
          <button class="btn btn-outline btn-sm" onclick="editBlog('${b.id}')">Edit</button>
          <button class="btn btn-danger btn-sm" onclick="deleteBlog('${b.id}')">Delete</button>
        </div></td>
      </tr>`).join('') || `<tr><td colspan="4" style="text-align:center;padding:30px;color:var(--slate-light);">No blog posts yet</td></tr>`}
      </tbody>
    </table>
  </div>`;
}
function startNewBlog(){ State.adminEditingBlog = { id:null, title:'', excerpt:'', content:'', author:'Exampoll Team', coverImage:'', metaTitle:'', metaDescription:'', metaKeywords:'', published:true }; render(); }
function editBlog(id){ State.adminEditingBlog = JSON.parse(JSON.stringify(State.blogs.find(b=>b.id===id))); render(); }
async function deleteBlog(id){
  if(!confirm('Delete this blog post?')) return;
  await deleteBlogRow(id);
  State.blogs = State.blogs.filter(b=>b.id!==id);
  render(); showToast('Blog post deleted');
}
function adminBlogEditor(draft){
  const isNew = !draft.id;
  const previewSlug = slugify(draft.title||'your-post-title');
  return `
  <div class="admin-topbar"><h2>${isNew?'New Blog Post':'Edit Blog Post'}</h2><button class="btn btn-ghost" onclick="State.adminEditingBlog=null;render();">← Back to list</button></div>
  <div class="editor-panel">
    <div class="form-grid">
      <div class="field full"><label>Title</label><input class="input" id="b-title" value="${esc(draft.title)}" placeholder="e.g. How to Choose the Right College" oninput="document.getElementById('b-slug-preview').textContent=slugify(this.value)"/></div>
      <div class="field full"><label>URL (auto-generated from title)</label><p style="font-size:12.5px;color:var(--slate-light);" >exampoll.online/blog/<span id="b-slug-preview">${esc(previewSlug)}</span></p></div>
      <div class="field full"><label>Short Excerpt (used in previews &amp; as fallback SEO description)</label><textarea id="b-excerpt" placeholder="One or two lines summarising the article...">${esc(draft.excerpt||'')}</textarea></div>
      <div class="field full"><label>Full Content</label><textarea id="b-content" style="min-height:220px;" placeholder="Write the full article here...">${esc(draft.content||'')}</textarea></div>
      <div class="field"><label>Author</label><input class="input" id="b-author" value="${esc(draft.author||'Exampoll Team')}"/></div>
      <div class="field full"><label>Cover Image</label>
        <input type="file" class="input" id="b-image-file" accept="image/*" onchange="uploadBlogImage(this)"/>
        <input type="hidden" id="b-image" value="${esc(draft.coverImage||'')}"/>
        <div id="b-image-preview" style="margin-top:8px;">${draft.coverImage?`<img src="${esc(draft.coverImage)}" alt="Blog cover preview" style="height:80px;border-radius:8px;"/>`:''}</div>
        <p style="font-size:12px;color:var(--slate-light);margin-top:4px;">Uploads to Supabase Storage bucket "blog-images" (create it once — public bucket, same as college-images).</p>
      </div>
      <div class="field"><label class="switch"><input type="checkbox" id="b-pub" ${draft.published?'checked':''}/> Published (visible to students &amp; search engines)</label></div>

      <div class="field full" style="border-top:1px dashed var(--line);padding-top:16px;margin-top:6px;">
        <label style="font-weight:800;">SEO Settings (for Google) — optional, falls back to Title/Excerpt if left blank</label>
      </div>
      <div class="field full"><label>Meta Title (ideally under 60 characters)</label><input class="input" id="b-meta-title" value="${esc(draft.metaTitle||'')}" placeholder="${esc(draft.title||'')} | Exampoll Blog"/></div>
      <div class="field full"><label>Meta Description (ideally under 155 characters)</label><textarea id="b-meta-desc" placeholder="A short, search-friendly summary of the article for Google search results...">${esc(draft.metaDescription||'')}</textarea></div>
      <div class="field full"><label>Meta Keywords (comma-separated)</label><input class="input" id="b-meta-keywords" value="${esc(draft.metaKeywords||'')}" placeholder="e.g. college admission tips, how to choose a college"/></div>
    </div>
  </div>
  <div style="display:flex;gap:10px;">
    <button class="btn btn-primary" onclick="this.disabled=true;this.textContent='Saving...';saveBlogDraft(${isNew})">Save Post</button>
    <button class="btn btn-outline" onclick="State.adminEditingBlog=null;render();">Cancel</button>
  </div>`;
}
async function saveBlogDraft(isNew){
  const title = document.getElementById('b-title').value.trim();
  if(!title){ showToast('Title is required'); return; }
  const draft = State.adminEditingBlog;
  const obj = {
    id: draft.id || uid('blog'), slug: slugify(title), title,
    excerpt: document.getElementById('b-excerpt').value.trim(),
    content: document.getElementById('b-content').value.trim(),
    author: document.getElementById('b-author').value.trim() || 'Exampoll Team',
    coverImage: document.getElementById('b-image').value.trim(),
    coverGradient: gradientForSeed(title),
    metaTitle: document.getElementById('b-meta-title').value.trim(),
    metaDescription: document.getElementById('b-meta-desc').value.trim(),
    metaKeywords: document.getElementById('b-meta-keywords').value.trim(),
    published: document.getElementById('b-pub').checked,
    date: draft.date || new Date().toISOString()
  };
  if(isNew) State.blogs.unshift(obj);
  else State.blogs = State.blogs.map(b=>b.id===obj.id?obj:b);
  await saveBlogs();
  State.adminEditingBlog = null;
  render();
  showToast(isNew?'Blog post added':'Blog post updated');
}

/* ---- Admin: Enquiries ---- */
function adminEnquiries(){
  const f = State.enquiryFilters;
  let list = State.enquiries.filter(e=>{
    if(f.status && e.status!==f.status) return false;
    if(f.q){ const q=f.q.toLowerCase(); if(!(e.name.toLowerCase().includes(q)||e.mobile.includes(q)||e.email.toLowerCase().includes(q))) return false; }
    return true;
  });
  return `
  <div class="admin-topbar"><h2>Enquiries</h2></div>
  <div class="admin-toolbar">
    <input class="input" id="enquiry-search-input" placeholder="Search name, mobile or email" value="${esc(f.q)}" oninput="onEnquirySearchInput(this.value)"/>
    <select onchange="State.enquiryFilters.status=this.value;render();">
      <option value="">All statuses</option>
      ${['New','Contacted','Follow-up','Converted','Closed'].map(s=>`<option ${f.status===s?'selected':''}>${s}</option>`).join('')}
    </select>
  </div>
  <div class="admin-table-wrap">
    <table class="admin-table">
      <thead><tr><th>Student</th><th>Contact</th><th>Course</th><th>College</th><th>Date</th><th>Status</th></tr></thead>
      <tbody>
      ${list.map(e=>`<tr>
        <td><strong>${esc(e.name)}</strong>${e.message?`<br><span style="color:var(--slate-light);font-size:12px;">"${esc(e.message.slice(0,40))}${e.message.length>40?'…':''}"</span>`:''}</td>
        <td>${esc(e.mobile)}<br><span style="color:var(--slate-light);font-size:12px;">${esc(e.email)}</span></td>
        <td>${esc(e.course||'—')}</td>
        <td>${esc(e.college||'—')}</td>
        <td>${new Date(e.date).toLocaleDateString('en-IN')}</td>
        <td><select class="status-select" onchange="updateEnquiryStatus('${e.id}', this.value)">
          ${['New','Contacted','Follow-up','Converted','Closed'].map(s=>`<option ${e.status===s?'selected':''}>${s}</option>`).join('')}
        </select></td>
      </tr>`).join('') || `<tr><td colspan="6" style="text-align:center;padding:30px;color:var(--slate-light);">No enquiries match your filters</td></tr>`}
      </tbody>
    </table>
  </div>`;
}


/* ================= BUSINESS TRACKERS (deals, admissions, book orders) ================= */
const BIZ_SECS=['biz_deals','biz_adm','biz_books'];
const DEAL_ST=['Not contacted','In talk','Agreement done','Paused'];
const ADM_ST=['Lead','Shortlisted','Applied','Admitted','Fee received','Dropped'];
function bizData(){ if(!State.biz) State.biz={deals:{},adm:{}}; return State.biz; }
async function bizLoad(){
  if(State.bizLoading) return; State.bizLoading=true;
  try{
    const r=await sb.from('site_settings').select('value').eq('key','biz_tracker').maybeSingle();
    let o={}; try{o=JSON.parse((r.data&&r.data.value)||'{}')}catch(e){}
    State.biz={deals:o.deals||{},adm:o.adm||{}};
  }catch(e){ State.biz=State.biz||{deals:{},adm:{}}; }
  State.bizLoaded=true; State.bizLoading=false;
  if(BIZ_SECS.includes(State.adminSection)) render();
}
async function bizSave(){ const ok=await saveSetting('biz_tracker',JSON.stringify(bizData())); if(ok) showToast('Saved'); }
function bizTabs(sec){
  const T=[['biz_deals','🤝 College deals'],['biz_adm','🎓 Admissions & revenue'],['biz_books','📦 Book orders']];
  return `<div class="cu-tabs" role="tablist">${T.map(([k,l])=>`<button type="button" role="tab" aria-selected="${sec===k}" class="${sec===k?'on':''}" onclick="State.adminSection='${k}';render();">${l}</button>`).join('')}</div>`;
}
function bizInr(n){ return '₹'+(Math.round(+n||0)).toLocaleString('en-IN'); }
function bizDeal(id){ const d=bizData().deals; return d[id]||(d[id]={status:'Not contacted',fee:'',contact:'',phone:'',notes:''}); }
function bizSetDeal(id,k,v){ bizDeal(id)[k]=v; }
function bizDealFee(e){ const c=State.colleges.find(x=>x.name===e.college); const d=c&&bizData().deals[c.id]; return d&&+d.fee>0?+d.fee:0; }
function adminBizDeals(){
  if(!State.bizLoaded){ bizLoad(); }
  const D=bizData().deals, q=(State.bizQ||'').toLowerCase();
  const list=State.colleges.filter(c=>!q||c.name.toLowerCase().includes(q));
  const done=State.colleges.filter(c=>D[c.id]&&D[c.id].status==='Agreement done').length;
  const talk=State.colleges.filter(c=>D[c.id]&&D[c.id].status==='In talk').length;
  return `
  <div class="admin-topbar"><h2>College deals</h2><button class="btn btn-primary btn-sm" onclick="bizSave()">Save all</button></div>
  <p class="cu-help">Track your agreement with each college: status, fee you get per admission, and who to contact. Only for your own use, nothing here is shown on the website. Agreements done: <strong>${done}</strong> · In talk: <strong>${talk}</strong> · Total colleges: ${State.colleges.length}.</p>
  <div class="admin-toolbar"><input class="input" placeholder="Search college" value="${esc(State.bizQ||'')}" oninput="State.bizQ=this.value;clearTimeout(window._bq);window._bq=setTimeout(render,250)"/></div>
  <div class="admin-table-wrap"><table class="admin-table">
    <thead><tr><th>College</th><th>Status</th><th>Fee per admission (₹)</th><th>Contact person</th><th>Phone</th><th>Notes</th></tr></thead>
    <tbody>${list.map(c=>{const d=D[c.id]||{status:'Not contacted',fee:'',contact:'',phone:'',notes:''};return `<tr>
      <td><strong>${esc(c.name)}</strong></td>
      <td><select class="status-select" onchange="bizSetDeal('${esc(c.id)}','status',this.value)">${DEAL_ST.map(x=>`<option ${d.status===x?'selected':''}>${x}</option>`).join('')}</select></td>
      <td><input class="input" type="number" min="0" style="width:110px" value="${esc(d.fee)}" onchange="bizSetDeal('${esc(c.id)}','fee',this.value)"/></td>
      <td><input class="input" style="width:140px" value="${esc(d.contact)}" onchange="bizSetDeal('${esc(c.id)}','contact',this.value)"/></td>
      <td><input class="input" style="width:130px" value="${esc(d.phone)}" onchange="bizSetDeal('${esc(c.id)}','phone',this.value)"/></td>
      <td><input class="input" style="width:200px" value="${esc(d.notes)}" onchange="bizSetDeal('${esc(c.id)}','notes',this.value)"/></td>
    </tr>`;}).join('')||`<tr><td colspan="6" style="text-align:center;padding:30px;color:var(--slate-light);">No college found</td></tr>`}</tbody>
  </table></div>`;
}
function bizSetAdm(id,k,v){ const a=bizData().adm; (a[id]||(a[id]={stage:'Lead',fee:'',note:''}))[k]=v; if(k==='stage'||k==='fee') render(); }
function adminBizAdm(){
  if(!State.bizLoaded){ bizLoad(); }
  const A=bizData().adm, fs=State.bizStage||'';
  const leads=State.enquiries.filter(e=>!cuetLeadType(e)&&(e.college||e.course));
  const row=e=>Object.assign({stage:'Lead',fee:'',note:''},A[e.id]||{});
  const list=leads.filter(e=>!fs||row(e).stage===fs);
  const feeOf=e=>{const r=row(e);return +r.fee>0?+r.fee:bizDealFee(e);};
  const cnt=st=>leads.filter(e=>row(e).stage===st).length;
  const got=leads.filter(e=>row(e).stage==='Fee received').reduce((t,e)=>t+feeOf(e),0);
  const exp=leads.filter(e=>['Admitted'].includes(row(e).stage)).reduce((t,e)=>t+feeOf(e),0);
  return `
  <div class="admin-topbar"><h2>Admissions & revenue</h2><button class="btn btn-primary btn-sm" onclick="bizSave()">Save all</button></div>
  <p class="cu-help">Move each college enquiry from lead to admission. The fee comes from your college deal; type a different fee on a row to override it.</p>
  <div class="kpi-row">
    <div class="kpi"><div class="lbl">Enquiries</div><div class="val">${leads.length}</div></div>
    <div class="kpi"><div class="lbl">Admitted</div><div class="val">${cnt('Admitted')+cnt('Fee received')}</div></div>
    <div class="kpi"><div class="lbl">Fee received</div><div class="val">${bizInr(got)}</div></div>
    <div class="kpi"><div class="lbl">Admitted, fee pending</div><div class="val">${bizInr(exp)}</div></div>
  </div>
  <div class="admin-toolbar"><select onchange="State.bizStage=this.value;render();"><option value="">All stages</option>${ADM_ST.map(x=>`<option value="${x}" ${fs===x?'selected':''}>${x} (${cnt(x)})</option>`).join('')}</select></div>
  <div class="admin-table-wrap"><table class="admin-table">
    <thead><tr><th>Student</th><th>College / course</th><th>Stage</th><th>Fee (₹)</th><th>Note</th></tr></thead>
    <tbody>${list.map(e=>{const r=row(e),f=feeOf(e);return `<tr>
      <td><strong>${esc(e.name)}</strong><br><span style="color:var(--slate-light);font-size:12px;">${esc(e.mobile)} · ${e.date?new Date(e.date).toLocaleDateString('en-IN'):''}</span></td>
      <td>${esc(e.college||'—')}<br><span style="color:var(--slate-light);font-size:12px;">${esc(e.course||'')}</span></td>
      <td><select class="status-select" onchange="bizSetAdm('${esc(e.id)}','stage',this.value)">${ADM_ST.map(x=>`<option ${r.stage===x?'selected':''}>${x}</option>`).join('')}</select></td>
      <td><input class="input" type="number" min="0" style="width:100px" placeholder="${f||''}" value="${esc(r.fee)}" onchange="bizSetAdm('${esc(e.id)}','fee',this.value)"/></td>
      <td><input class="input" style="width:180px" value="${esc(r.note)}" onchange="bizSetAdm('${esc(e.id)}','note',this.value)"/></td>
    </tr>`;}).join('')||`<tr><td colspan="5" style="text-align:center;padding:30px;color:var(--slate-light);">No enquiries here</td></tr>`}</tbody>
  </table></div>`;
}
function bizBookOrders(){ return State.enquiries.filter(e=>cuetLeadType(e)==='book_order'); }
function adminBizBooks(){
  const L=bizBookOrders(), fs=State.bizBookSt||'';
  const list=L.filter(e=>!fs||e.status===fs);
  const ST=['New','Contacted','Follow-up','Converted','Closed'];
  return `
  <div class="admin-topbar"><h2>Book orders</h2></div>
  <p class="cu-help">Every order from the /cuet-books page is saved here, so it is safe even if the WhatsApp chat is lost. Set status <strong>Converted</strong> when the book is delivered. Total orders: ${L.length} · Waiting: ${L.filter(e=>e.status==='New').length}.</p>
  <div class="admin-toolbar"><select onchange="State.bizBookSt=this.value;render();"><option value="">All statuses</option>${ST.map(x=>`<option ${fs===x?'selected':''}>${x}</option>`).join('')}</select></div>
  <div class="admin-table-wrap"><table class="admin-table">
    <thead><tr><th>Customer</th><th>Order</th><th>Date</th><th>Status</th></tr></thead>
    <tbody>${list.map(e=>{const ph=String(e.mobile||'').replace(/[^\d+]/g,'');const det=String(e.message||'').replace(/^\[CUET page - [^\]]+\]\s*/,'');return `<tr>
      <td><strong>${esc(e.name)}</strong><br>${ph?`<a href="tel:${esc(ph)}">${esc(e.mobile)}</a> · <a href="https://wa.me/${esc(ph.replace(/^\+/,'').length===10?'91'+ph.replace(/^\+/,''):ph.replace(/^\+/,''))}" target="_blank" rel="noopener" style="font-size:12px;">WhatsApp</a>`:'<span style="color:var(--slate-light);font-size:12px;">No number (quick order)</span>'}</td>
      <td style="max-width:360px;font-size:12.5px;word-break:break-word;">${esc(det||'—')}</td>
      <td>${e.date?new Date(e.date).toLocaleDateString('en-IN'):''}</td>
      <td><select class="status-select" onchange="updateEnquiryStatus('${e.id}', this.value)">${ST.map(x=>`<option ${e.status===x?'selected':''}>${x}</option>`).join('')}</select></td>
    </tr>`;}).join('')||`<tr><td colspan="4" style="text-align:center;padding:30px;color:var(--slate-light);">No book orders yet</td></tr>`}</tbody>
  </table></div>`;
}

/* ================= CUET LEADS (from the /cuet page forms) ================= */
const CL_TYPES = { 'alert':'Notification alert', 'student-panel-waitlist':'Student panel waitlist', 'book_order':'Book order', 'counselling_batch':'Counselling batch' };
function cuetLeadType(e){ const m = /^\[CUET page - ([^\]]+)\]/.exec(e.message||''); return m ? m[1] : ''; }
function cuetLeadList(){ return (State.enquiries||[]).filter(e => cuetLeadType(e)); }
function adminCuetLeads(){
  const all = cuetLeadList();
  const ft = State.cuetLeadType || '', fs = State.cuetLeadStatus || '';
  const list = all.filter(e => (!ft || cuetLeadType(e)===ft) && (!fs || e.status===fs));
  const cnt = t => all.filter(e => cuetLeadType(e)===t).length;
  const types = [...new Set(all.map(cuetLeadType).concat(Object.keys(CL_TYPES)))];
  return `
  <div class="admin-topbar"><h2>CUET Leads</h2><button class="btn btn-outline btn-sm" onclick="exportCuetLeads()">⬇ Download CSV</button></div>
  <p class="cu-help">Everyone who filled a form on the CUET page: notification alerts, book orders, counselling batch requests and student panel waitlist. Total: ${all.length}.</p>
  <div class="admin-toolbar">
    <select onchange="State.cuetLeadType=this.value;render();">
      <option value="">All types (${all.length})</option>
      ${types.map(t=>`<option value="${esc(t)}" ${ft===t?'selected':''}>${esc(CL_TYPES[t]||t)} (${cnt(t)})</option>`).join('')}
    </select>
    <select onchange="State.cuetLeadStatus=this.value;render();">
      <option value="">All statuses</option>
      ${['New','Contacted','Follow-up','Converted','Closed'].map(x=>`<option ${fs===x?'selected':''}>${x}</option>`).join('')}
    </select>
  </div>
  <div class="admin-table-wrap"><table class="admin-table">
    <thead><tr><th>Type</th><th>Name</th><th>Phone</th><th>Details</th><th>Date</th><th>Status</th></tr></thead>
    <tbody>
    ${list.map(e=>{
      const ph = String(e.mobile||'').replace(/[^\d+]/g,'');
      const det = String(e.message||'').replace(/^\[CUET page - [^\]]+\]\s*/,'');
      return `<tr>
        <td><span class="badge">${esc(CL_TYPES[cuetLeadType(e)]||cuetLeadType(e))}</span></td>
        <td><strong>${esc(e.name)}</strong></td>
        <td>${ph ? `<a href="tel:${esc(ph)}">${esc(e.mobile)}</a><br><a href="https://wa.me/${esc(ph.replace(/^\+/,'').length===10?'91'+ph.replace(/^\+/,''):ph.replace(/^\+/,''))}" target="_blank" rel="noopener" style="font-size:12px;">WhatsApp</a>` : '—'}</td>
        <td style="max-width:320px;font-size:12.5px;color:var(--slate-light);word-break:break-word;">${esc(det||'—')}</td>
        <td>${e.date ? new Date(e.date).toLocaleDateString('en-IN') : ''}</td>
        <td><select class="status-select" onchange="updateEnquiryStatus('${e.id}', this.value)">
          ${['New','Contacted','Follow-up','Converted','Closed'].map(x=>`<option ${e.status===x?'selected':''}>${x}</option>`).join('')}
        </select></td>
      </tr>`;}).join('') || `<tr><td colspan="6" style="text-align:center;padding:30px;color:var(--slate-light);">No CUET leads yet</td></tr>`}
    </tbody>
  </table></div>`;
}
function exportCuetLeads(){
  const q = v => '"' + String(v==null?'':v).replace(/"/g,'""') + '"';
  const rows = [['Type','Name','Phone','Details','Date','Status']].concat(cuetLeadList().map(e => [
    CL_TYPES[cuetLeadType(e)]||cuetLeadType(e), e.name, e.mobile, String(e.message||'').replace(/^\[CUET page - [^\]]+\]\s*/,''),
    e.date ? new Date(e.date).toISOString().slice(0,10) : '', e.status ]));
  const blob = new Blob(['﻿' + rows.map(r => r.map(q).join(',')).join('\n')], { type:'text/csv;charset=utf-8' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'cuet-leads.csv';
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href), 1000);
}

async function updateEnquiryStatus(id, status){
  const e = State.enquiries.find(x=>x.id===id);
  if(!e) return;
  e.status = status;
  try{ const { error } = await sb.from('enquiries').update({ status }).eq('id', id); if(error) throw error; showToast('Status updated'); }
  catch(err){ showToast('Could not save — try again'); }
}

/* ================= INIT ================= */
(function init(){
  State.route = currentPath();

  // Paint something real IMMEDIATELY — from last-visit cache if we have
  // it, otherwise from the built-in seed data. No network round trip
  // blocks the very first paint anymore.
  const hadCache = loadFromCache();
  State.dataReady = !!hadCache;
  if(!hadCache){
    State.catalog = seedCourseCatalog();
    if(IS_PREVIEW){ State.colleges = seedColleges(); State.blogs = seedBlogs(); }
  }
  render();

  // Then quietly fetch the real data in the background and re-render
  // once it lands (this also refreshes the cache for next time).
  loadAll().then(()=>{ State.dataReady = true; render(); }).catch(()=>{});
})();
