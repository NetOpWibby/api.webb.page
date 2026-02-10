CREATE MIGRATION m1u2xndivkfflst5rvjj76yxeliqntwlx2vgnkq4kqwdnzdwaebm6q
    ONTO m12xsz6bn2rds7qkyl6o3o6so3pjbie3m7m7pv67q6x2ba57dn53sq
{
  CREATE MODULE api IF NOT EXISTS;
  CREATE MODULE logger IF NOT EXISTS;
  CREATE SCALAR TYPE api::Scope EXTENDING enum<BLOG, BLOG_READ, PROFILE, PROFILE_READ, SCROBBLE, SCROBBLE_READ, USER, USER_READ>;
  CREATE SCALAR TYPE logger::LogLevel EXTENDING enum<DEBUG, ERROR, INFO, PANIC, WARNING>;
  CREATE TYPE api::PersonalKey {
      CREATE REQUIRED LINK owner: default::User;
      CREATE REQUIRED PROPERTY created: std::datetime {
          SET default := (std::datetime_of_transaction());
          SET readonly := true;
      };
      CREATE PROPERTY expires: std::datetime;
      CREATE REQUIRED PROPERTY key: std::str;
      CREATE REQUIRED PROPERTY scope: api::Scope;
  };
  CREATE TYPE logger::Log {
      CREATE PROPERTY context: std::bytes;
      CREATE PROPERTY level: logger::LogLevel {
          SET default := (logger::LogLevel.INFO);
      };
      CREATE REQUIRED PROPERTY message: std::str;
      CREATE PROPERTY time: std::datetime {
          SET default := (std::datetime_of_transaction());
          SET readonly := true;
      };
  };
};
