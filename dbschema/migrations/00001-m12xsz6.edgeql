CREATE MIGRATION m12xsz6bn2rds7qkyl6o3o6so3pjbie3m7m7pv67q6x2ba57dn53sq
    ONTO initial
{
  CREATE SCALAR TYPE default::AccountLoginMethod EXTENDING enum<LINK, TOKEN>;
  CREATE SCALAR TYPE default::MonkSkinTone EXTENDING enum<MONK_01, MONK_02, MONK_03, MONK_04, MONK_05, MONK_06, MONK_07, MONK_08, MONK_09, MONK_10, UNSET>;
  CREATE SCALAR TYPE default::PFPShape EXTENDING enum<CIRCLE, CUSTOM, DIAMOND, SQUARE, SQUIRCLE, TRIANGLE_DOWN, TRIANGLE_UP>;
  CREATE SCALAR TYPE default::Pronoun EXTENDING enum<AE, E, EY, FAE, HE, PER, SHE, THEY, UNSET, VE, XE, ZE, ZIE>;
  CREATE FUTURE no_linkful_computed_splats;
  CREATE ABSTRACT TYPE default::BaseRecord {
      CREATE REQUIRED PROPERTY created: std::datetime {
          SET default := (std::datetime_of_transaction());
          SET readonly := true;
      };
      CREATE REQUIRED PROPERTY updated: std::datetime {
          SET default := (std::datetime_of_transaction());
      };
  };
  CREATE TYPE default::User EXTENDING default::BaseRecord {
      CREATE REQUIRED PROPERTY email: std::str {
          CREATE CONSTRAINT std::exclusive;
      };
      CREATE REQUIRED PROPERTY username: std::str {
          CREATE CONSTRAINT std::exclusive;
      };
      CREATE INDEX ON ((.email, .username));
      CREATE PROPERTY banner: std::str;
      CREATE PROPERTY bio: std::str {
          SET default := 'm y s t e r i o u s';
      };
      CREATE PROPERTY language: std::str;
      CREATE PROPERTY location: std::str;
      CREATE PROPERTY loginMethod: default::AccountLoginMethod {
          SET default := (default::AccountLoginMethod.LINK);
      };
      CREATE REQUIRED PROPERTY name: std::str {
          SET default := 'Anon Mous';
      };
      CREATE PROPERTY palette: array<std::str>;
      CREATE PROPERTY pfp: tuple<path: std::str, shape: default::PFPShape, source: std::str>;
      CREATE PROPERTY pronoun: default::Pronoun {
          SET default := (default::Pronoun.UNSET);
      };
      CREATE PROPERTY skintone: default::MonkSkinTone {
          SET default := (default::MonkSkinTone.UNSET);
      };
      CREATE PROPERTY timezone: std::str;
  };
  CREATE TYPE default::Key EXTENDING default::BaseRecord {
      CREATE REQUIRED LINK owner: default::User;
  };
  CREATE TYPE default::Login EXTENDING default::BaseRecord {
      CREATE REQUIRED LINK `for`: default::User;
      CREATE REQUIRED PROPERTY token: std::str;
  };
  CREATE TYPE default::Session EXTENDING default::BaseRecord {
      CREATE REQUIRED LINK `for`: default::User;
      CREATE PROPERTY device: std::str;
      CREATE PROPERTY expires: std::datetime;
      CREATE PROPERTY ip: std::str;
      CREATE PROPERTY nickname: std::str;
      CREATE REQUIRED PROPERTY token: std::str;
  };
};
