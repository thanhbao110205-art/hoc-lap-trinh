# Chép phim sang trang:  python3 xuat.py <thư mục trang> [vat-ly]
# Không ghi gì thêm: 14 phim Học lập trình → js/phim-video.js.  Thêm vat-ly: 6 phim Vật lý → js/phim-vat-ly.js
import json,os,shutil,sys,subprocess
TRANG=sys.argv[1]; VL=sys.argv[2:]==['vat-ly']; os.makedirs(TRANG+'/phim',exist_ok=True); kq={}
dai=lambda f: round(float(subprocess.check_output(['ffprobe','-v','quiet','-show_entries','format=duration','-of','csv=p=0',f])),1)
for ma in ('roi-tu-do newton nang-luong cong-huong troi-xanh thoi-gian' if VL else 'mot-lan-bam phieu ke-hoach nhanh kiem nhieu-ai ham vong-lap doan-chu chia-doi mo-trang luu-moc bam day-chuyen').split():
    f=f'ra/{ma}.mp4'
    try: g=dai(f)
    except subprocess.CalledProcessError: print('thiếu',ma); continue
    if ma=='phieu':
        E={e['id']:e['t'] for e in json.load(open('../phim-phieu/events.json'))['ev'] if e['type']=='vo'}
        loi=[[round(E[i],1),chu] for i,chu,_ in json.load(open('../phim-phieu/loi.json'))]; chuong=[[0,'Giao mơ hồ'],[17,'Năm dòng'],[50,'Nhận lại']]; bia='du-lieu/phieu-bia/bia.jpg'
    else:
        m=json.load(open(f'du-lieu/{ma}/moc.json')); p=json.load(open(f'du-lieu/{ma}/phim.json'))
        loi=[[round(c['t'],1),c['chu']] for c in m['cau']]; chuong=[[0 if i==0 else round(t,1),c['ten']] for i,(t,c) in enumerate(zip(m['chuong'],p['canh']))]; bia=f'du-lieu/{ma}/bia.jpg'
    shutil.copy(f,f'{TRANG}/phim/{ma}.mp4'); shutil.copy(bia,f'{TRANG}/phim/{ma}.jpg'); kq[ma]={**({'ten':p['ten']} if VL else {}),'giay':g,'chuong':chuong,'loi':loi}
dong=[f"  {json.dumps(k)}: {json.dumps(v,ensure_ascii=False)}" for k,v in kq.items()]
if VL: ten,mo='phim-vat-ly',"window.PHIM_VIDEO = Object.assign(window.PHIM_VIDEO || {}, {\n"
else: ten,mo='phim-video',"window.PHIM_VIDEO = {\n"
open(f'{TRANG}/js/{ten}.js','w').write(f"/* {ten}.js — Độ dài, mốc cảnh và lời của các phim trong thư mục phim/.\n   Tệp này do bộ dựng phim ghi ra (cong-cu/phim/xuat.py), đừng sửa tay. */\n"+mo+",\n".join(dong)+("\n});\n" if VL else "\n};\n")); print(len(kq),'phim')
