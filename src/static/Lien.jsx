// db.createUser({
//   user: "admin",
//   pwd: "password",
//   roles: [{ role: "userAdminAnyDatabase", db: "admin" }],
// });
//const link = 'http://localhost:40002';
const link = 'https://callcenter.bboxxvm.com';
// export const domaine = '.bboxxvm.com';
export const domaine = '.localhost';

//export const big_data = 'http://localhost:40002/bboxx/support';

//export const big_data_issue = 'http://localhost:40002/issue';

export const lien = `${link}/bboxx/support`;
export const lien_intervention = `${link}/intervention`;
export const big_data = `${link}/bboxx/support`;
export const lien_settings = `${link}/bboxx/settings`;
export const lien_socket = link;
export const lien_conge = `${link}/admin/conge`;
export const lien_ontime = `${link}/ontime`;
export const lien_issue = `${link}/issue`;
export const portofolio = `${link}/bboxx/portofolio`;
export const big_data_issue = `${link}/issue`;
export const lien_servey = `${link}/servey`;
export const lien_image = `${link}/bboxx/image`;
export const lien_imagecontrollers = `${link}/bboxx/imagecontrollers`;
export const lien_dt = `${link}/dt`;
export const lien_file = `${link}/bboxx/file`;
export const lien_terrain = `${link}/bboxx/terrain`;
export const account_manager = `${link}/account_manager`;
export const communication = `${link}/communication`;
export const lien_file_communication = `${link}/bboxx/file/communication`;
export const lien_file_intervention = `${link}/bboxx/image/intervention`;
export const lien_profile = `${link}/bboxx/image/profile`;

// const cookie = document.cookie
//   .split('; ')
//   .find((row) => row.startsWith('access'))
//   ?.split('=')[1];

const token = localStorage.getItem('access');

export const version = '4.2';
export const config = {
  headers: {
    'Content-Type': 'application/json',
    Authorization: 'Bearer ' + token,
  },
};
export const configfile = {
  headers: {
    Authorization: 'Bearer ' + token,
  },
};

export const dateFrancais = (donner) => {
  let dates = new Date(donner);
  return `${dates.getDate()}/${dates.getMonth() + 1}/${dates.getFullYear()}`;
};

export const returnDelai = async (statut, deedline, today) => {
  if (deedline && today) {
    const a = _.filter(deedline, { plainte: statut });
    if (a.length > 0) {
      //si la plainte existe je cherche le jour
      let critere = a[0].critere.filter((x) => x.jour === today.day_of_week);
      if (critere.length > 0) {
        //si le critere existe
        let debutHeure = critere[0].debut.split(':')[0];
        let debutMinutes = critere[0].debut.split(':')[1];
        if (
          new Date(today.datetime).getHours() > parseInt(debutHeure) ||
          (new Date(today.datetime).getHours() === parseInt(debutHeure) &&
            new Date(today.datetime).getMinutes() >= parseInt(debutMinutes))
        ) {
          return critere[0]?.delai;
        } else {
          return a[0]?.defaut;
        }
      } else {
        return a[0]?.defaut;
      }
    } else {
      return 0;
    }
  }
};
import React from 'react';

export function TimeCounter(dateTime) {
  const [remainingTimeInSeconds, setRemainingTimeInSeconds] = React.useState(
    dateTime * 60
  );
  React.useEffect(() => {
    const targetTime = Number(dateTime); // timestamp en ms

    const updateTimer = () => {
      const now = Date.now(); // plus précis et direct
      const diff = Math.floor((targetTime - now) / 1000);
      setRemainingTimeInSeconds(diff > 0 ? diff : 0);
    };

    updateTimer(); // initialisation immédiate

    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, [dateTime]);

  if (remainingTimeInSeconds <= 0) {
    return (
      <p
        style={{
          background: 'red',
          padding: '0px',
          margin: '0px',
          height: '50%',
          fontSize: '12px',
          color: 'white',
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          borderRadius: '5px',
          justifyContent: 'center',
        }}
      >
        OUT SLA
      </p>
    );
  } else {
    const days = Math.floor(remainingTimeInSeconds / (24 * 3600));
    const hours = Math.floor((remainingTimeInSeconds % (24 * 3600)) / 3600);
    const minutes = Math.floor((remainingTimeInSeconds % 3600) / 60);
    const seconds = remainingTimeInSeconds % 60;
    return (
      <p
        style={{
          background: 'green',
          padding: '0px',
          borderRadius: '10px',
          margin: '0px',
          height: '50%',
          fontSize: '12px',
          color: 'white',
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >{`
      ${days + 'jr'} ${hours + 'h'} ${minutes + 'm'} ${seconds + 's'}
      `}</p>
    );
  }
}

// Exemple d'utilisation

export const returnTime = (date1, date2) => {
  let resultat =
    (new Date(date2).getTime() - new Date(date1).getTime()) / 60000;
  if (resultat < 1) {
    return 1;
  } else {
    return resultat;
  }
};
export function capitalizeFirstLetter(string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}
export const returnName = (nom) => {
  if (nom) {
    const split = nom.split(' ');
    return nom.split(' ')[split.length - 1];
  } else {
    return '';
  }
};
export function TimeCounterTechnique(row) {
  let minutes =
    row.time_delai - returnTime(row.fullDateSave, new Date()).toFixed(0);

  const [remainingTimeInSeconds, setRemainingTimeInSeconds] = React.useState(
    minutes * 60
  );
  React.useEffect(() => {
    const intervals = setInterval(() => {
      setRemainingTimeInSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    // Nettoyage du timer à la fin
    return () => clearInterval(intervals);
  }, []);

  if (minutes <= 0) {
    return (
      <p
        style={{
          background: 'red',
          padding: '0px',
          margin: '0px',
          height: '50%',
          fontSize: '12px',
          color: 'white',
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        OUT SLA
      </p>
    );
  } else {
    const days = Math.floor(remainingTimeInSeconds / (24 * 3600));
    const hours = Math.floor((remainingTimeInSeconds % (24 * 3600)) / 3600);
    const minutes = Math.floor((remainingTimeInSeconds % 3600) / 60);
    const seconds = remainingTimeInSeconds % 60;
    return (
      <p
        style={{
          background: 'green',
          padding: '0px',
          margin: '0px',
          height: '50%',
          fontSize: '12px',
          color: 'white',
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >{`
      ${days + 'jr'} ${hours + 'h'} ${minutes + 'm'} ${seconds + 's'}
      `}</p>
    );
  }
}
export function dayDiff(d1, d2) {
  d1 = new Date(d1).getTime() / 86400000;
  d2 = new Date(d2).getTime() / 86400000;
  return new Number(d2 - d1).toFixed(0);
}

export function tronquerDecimales(nombre, decimales = 1) {
  const facteur = Math.pow(10, decimales);
  return Math.trunc(nombre * facteur) / facteur;
}
export const sat = [
  {
    region: 'South Kivu',
    shop: 'Baraka',
    nom_SAT: 'BARAKA NORD',
    _id: '1',
  },
  {
    region: 'South Kivu',
    shop: 'Baraka',
    nom_SAT: 'BARAKA OUEST',
    _id: '2',
  },
  {
    region: 'South Kivu',
    shop: 'Baraka',
    nom_SAT: 'BARAKA SUD',
    _id: '3',
  },
  {
    region: 'South Kivu',
    shop: 'Baraka',
    nom_SAT: 'FIZI KMS',
    _id: '4',
  },
  {
    region: 'South Kivu',
    shop: 'Baraka',
    nom_SAT: 'LUSENDA',
    _id: '5',
  },
  {
    region: 'Ituri',
    shop: 'Bunia shop',
    nom_SAT: 'BANKOKO CENTRE & LUMUMBA',
    _id: '6',
  },
  {
    region: 'Ituri',
    shop: 'Bunia shop',
    nom_SAT: 'HOHO ',
    _id: '7',
  },
  {
    region: 'Ituri',
    shop: 'Bunia shop',
    nom_SAT: 'KANYASI MUDZIPELA ',
    _id: '8',
  },
  {
    region: 'Ituri',
    shop: 'Bunia shop',
    nom_SAT: 'KINDIA & KASENYI',
    _id: '9',
  },
  {
    region: 'Ituri',
    shop: 'Bunia shop',
    nom_SAT: 'SIMBILIYABO ',
    _id: '10',
  },
  {
    region: 'Katanga',
    shop: 'Lubumbashi',
    nom_SAT: 'MUNUA ',
    _id: '11',
  },
  {
    region: 'Katanga',
    shop: 'Lubumbashi',
    nom_SAT: 'HEWA BORA & KASAPA',
    _id: '12',
  },
  {
    region: 'Katanga',
    shop: 'Lubumbashi',
    nom_SAT: 'TABERNACLE ',
    _id: '13',
  },
  {
    region: 'Katanga',
    shop: 'Lubumbashi',
    nom_SAT: 'KASANGIRI',
    _id: '14',
  },
  {
    region: 'Katanga',
    shop: 'Lubumbashi',
    nom_SAT: 'JOLI SITE ',
    _id: '15',
  },
  {
    region: 'Katanga',
    shop: 'Lubumbashi',
    nom_SAT: 'KARAVIA',
    _id: '16',
  },
  {
    region: 'Katanga',
    shop: 'Lubumbashi',
    nom_SAT: 'KILOBELOBE ',
    _id: '17',
  },
  {
    region: 'Katanga',
    shop: 'Lubumbashi',
    nom_SAT: 'KALUBWE 1',
    _id: '18',
  },
  {
    region: 'Katanga',
    shop: 'Lubumbashi',
    nom_SAT: 'RUASHI & BEL AIR',
    _id: '19',
  },
  {
    region: 'Katanga',
    shop: 'Lubumbashi',
    nom_SAT: 'KAMASAKA',
    _id: '20',
  },
  {
    region: 'Katanga',
    shop: 'Lubumbashi',
    nom_SAT: 'TABACONGO & BRIQUET',
    _id: '21',
  },
  {
    region: 'Katanga',
    shop: 'Lubumbashi',
    nom_SAT: 'KALUBWE 2',
    _id: '22',
  },
  {
    region: 'Katanga',
    shop: 'Kolwezi',
    nom_SAT: 'LUPUNDU 1',
    _id: '23',
  },
  {
    region: 'Katanga',
    shop: 'Kolwezi',
    nom_SAT: 'MUTOSHI',
    _id: '24',
  },
  {
    region: 'Katanga',
    shop: 'Kolwezi',
    nom_SAT: 'KAPATA',
    _id: '25',
  },
  {
    region: 'Katanga',
    shop: 'Kolwezi',
    nom_SAT: 'ROYAL 2',
    _id: '26',
  },
  {
    region: 'Katanga',
    shop: 'Kolwezi',
    nom_SAT: 'DILALA',
    _id: '27',
  },
  {
    region: 'Katanga',
    shop: 'Kolwezi',
    nom_SAT: 'AEROPORT',
    _id: '28',
  },
  {
    region: 'Katanga',
    shop: 'Kolwezi',
    nom_SAT: 'ISTM',
    _id: '29',
  },
  {
    region: 'Katanga',
    shop: 'Kolwezi',
    nom_SAT: 'LUPUNDU 2',
    _id: '30',
  },
  {
    region: 'Katanga',
    shop: 'Kolwezi',
    nom_SAT: 'GOUVERNORAT',
    _id: '31',
  },
  {
    region: 'Katanga',
    shop: 'Kolwezi',
    nom_SAT: 'MANIKA',
    _id: '32',
  },
  {
    region: 'Katanga',
    shop: 'Kolwezi',
    nom_SAT: 'LUILU',
    _id: '33',
  },
  {
    region: 'Katanga',
    shop: 'Kolwezi',
    nom_SAT: 'ROYAL 1',
    _id: '34',
  },
  {
    region: 'North Kivu',
    shop: 'Butembo',
    nom_SAT: 'MUSUSA',
    _id: '35',
  },
  {
    region: 'North Kivu',
    shop: 'Butembo',
    nom_SAT: 'BULENGERA',
    _id: '36',
  },
  {
    region: 'North Kivu',
    shop: 'Beni',
    nom_SAT: 'OICHA',
    _id: '37',
  },
  {
    region: 'North Kivu',
    shop: 'Beni',
    nom_SAT: 'MULEKERA',
    _id: '38',
  },
  {
    region: 'North Kivu',
    shop: 'Beni',
    nom_SAT: 'BUNGULU',
    _id: '39',
  },
  {
    region: 'South Kivu',
    shop: 'Bukavu shop',
    nom_SAT: 'BAGIRA NYAKAVOGO & BAGIRA LUMUMBA ',
    _id: '40',
  },
  {
    region: 'South Kivu',
    shop: 'Bukavu shop',
    nom_SAT: 'BRASSERIE & CIMPUNDA_BUHOLO',
    _id: '41',
  },
  {
    region: 'South Kivu',
    shop: 'Bukavu shop',
    nom_SAT: 'NZIBIRA ',
    _id: '42',
  },
  {
    region: 'South Kivu',
    shop: 'Bukavu shop',
    nom_SAT: 'MUDAKA_BIRAVA & KAVUMU CENTRE OUEST',
    _id: '43',
  },
  {
    region: 'South Kivu',
    shop: 'Bukavu shop',
    nom_SAT: "HOPITAL_PANZI_UEA & LA CONCORDE_ROUTE D'UVIRA",
    _id: '44',
  },
  {
    region: 'South Kivu',
    shop: 'Bukavu shop',
    nom_SAT: 'kaziba',
    _id: '45',
  },
  {
    region: 'South Kivu',
    shop: 'Bukavu shop',
    nom_SAT: 'MUSHINGA',
    _id: '46',
  },
  {
    region: 'South Kivu',
    shop: 'Bukavu shop',
    nom_SAT: 'LABOTTE_NYALUKEMBA',
    _id: '47',
  },
  {
    region: 'South Kivu',
    shop: 'Bukavu shop',
    nom_SAT: 'Walungu Centre',
    _id: '48',
  },
  {
    region: 'South Kivu',
    shop: 'Bukavu shop',
    nom_SAT: 'KAVUMU CENTRE EST & KATANA_KALEHE',
    _id: '49',
  },
  {
    region: 'South Kivu',
    shop: 'Bukavu shop',
    nom_SAT: 'MAJOR VANGU NORD_SUD & CLINIQUES',
    _id: '50',
  },
  {
    region: 'Tshopo',
    shop: 'Kisangani Shop',
    nom_SAT: 'Yanonge isangi',
    _id: '51',
  },
  {
    region: 'Tshopo',
    shop: 'Kisangani Shop',
    nom_SAT: 'cabine',
    _id: '52',
  },
  {
    region: 'Tshopo',
    shop: 'Kisangani Shop',
    nom_SAT: 'Cathedrale & tp',
    _id: '53',
  },
  {
    region: 'Tshopo',
    shop: 'Kisangani Shop',
    nom_SAT: 'BRALIMA & Stade_Pont_Tshopo',
    _id: '54',
  },
  {
    region: 'Tshopo',
    shop: 'Kisangani Shop',
    nom_SAT: 'Wenze_tshai ',
    _id: '55',
  },
  {
    region: 'Tshopo',
    shop: 'Kisangani Shop',
    nom_SAT: 'Boyoma & FARDC',
    _id: '56',
  },
  {
    region: 'Tshopo',
    shop: 'Kisangani Shop',
    nom_SAT: 'Simisimi',
    _id: '57',
  },
  {
    region: 'Tshopo',
    shop: 'Kisangani Shop',
    nom_SAT: 'Du 30 juin & Motumbe',
    _id: '58',
  },
  {
    region: 'Tshopo',
    shop: 'Kisangani Shop',
    nom_SAT: 'Sotexki ',
    _id: '59',
  },
  {
    region: 'Tshopo',
    shop: 'Kisangani Shop',
    nom_SAT: 'ARTISANAL & Kisangani Shop',
    _id: '60',
  },
  {
    region: 'Tshopo',
    shop: 'Kisangani Shop',
    nom_SAT: 'BANALIA',
    _id: '61',
  },
  {
    region: 'Kinshasa',
    shop: 'Kinshasa Ngaliema',
    nom_SAT: 'BRIKIN',
    _id: '62',
  },
  {
    region: 'Kinshasa',
    shop: 'Kinshasa Ngaliema',
    nom_SAT: 'BADIADINGI',
    _id: '63',
  },
  {
    region: 'Kinshasa',
    shop: 'Kinshasa Ngaliema',
    nom_SAT: 'TSHANGU',
    _id: '64',
  },
  {
    region: 'Kinshasa',
    shop: 'Kinshasa Ngaliema',
    nom_SAT: 'LUTENDELE',
    _id: '65',
  },
  {
    region: 'North Kivu',
    shop: 'Goma',
    nom_SAT: 'Himbi -kyeshero',
    _id: '66',
  },
  {
    region: 'North Kivu',
    shop: 'Goma',
    nom_SAT: 'Minova Centre',
    _id: '67',
  },
  {
    region: 'North Kivu',
    shop: 'Goma',
    nom_SAT: 'Mont-goma et virunga -mabanga',
    _id: '68',
  },
  {
    region: 'North Kivu',
    shop: 'Goma',
    nom_SAT: 'BWEREMANA_SAKE_KITCHANGA',
    _id: '69',
  },
  {
    region: 'North Kivu',
    shop: 'Goma',
    nom_SAT: 'Ndosho-Turunga',
    _id: '70',
  },
  {
    region: 'North Kivu',
    shop: 'Goma',
    nom_SAT: 'New SAT. NGUNGU-MASISI',
    _id: '71',
  },
  {
    region: 'North Kivu',
    shop: 'Goma',
    nom_SAT: 'New. SAT. RUBAYA CENTRE.',
    _id: '72',
  },
  {
    region: 'North Kivu',
    shop: 'Goma',
    nom_SAT: 'NUMBI_KALUNGU',
    _id: '73',
  },
  {
    region: 'Ituri',
    shop: 'Durba',
    nom_SAT: 'ARIWARA & ARU & INGBOKOLO',
    _id: '74',
  },
  {
    region: 'Ituri',
    shop: 'Durba',
    nom_SAT: 'KOKIZA & MALEMBA',
    _id: '75',
  },
  {
    region: 'Ituri',
    shop: 'Durba',
    nom_SAT: 'BANDAI & WATSA',
    _id: '76',
  },
  {
    region: 'Ituri',
    shop: 'Durba',
    nom_SAT: 'DJALASIGA',
    _id: '77',
  },
  {
    region: 'South Kivu',
    shop: 'Uvira',
    nom_SAT: 'KASENGA & KAVINVIRA',
    _id: '78',
  },
  {
    region: 'South Kivu',
    shop: 'Uvira',
    nom_SAT: 'Kalemie_Sud',
    _id: '79',
  },
  {
    region: 'South Kivu',
    shop: 'Uvira',
    nom_SAT: 'KALUNDU ',
    _id: '80',
  },
  {
    region: 'South Kivu',
    shop: 'Uvira',
    nom_SAT: 'LUBARIKA',
    _id: '81',
  },
  {
    region: 'South Kivu',
    shop: 'Uvira',
    nom_SAT: 'LUVUNGI',
    _id: '82',
  },
  {
    region: 'South Kivu',
    shop: 'Uvira',
    nom_SAT: 'STADE_UNITE & KIMANGA',
    _id: '83',
  },
  {
    region: 'South Kivu',
    shop: 'Uvira',
    nom_SAT: 'UVIRA CENTRE ',
    _id: '84',
  },
];
