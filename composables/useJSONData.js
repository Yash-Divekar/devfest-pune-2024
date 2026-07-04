import mainData from "../data/config.json";
import faqData from "../data/faq.json";
import scheduleData from "../data/schedule.json";
import sessionsData from "../data/sessions.json";
import speakersData from "../data/speakers.json";
import sponsorsData from "../data/sponsors.json";
import partnersData from "../data/partners.json";
import organizingTeamData from "../data/organizingTeam.json";
import teamData from "../data/team.json";
import cocData from "../data/coc.json";
import navbarData from "../data/navbar.json";
import teamLeadsData from "../data/teamLeads.json";

export const useJSONData = () => {
  return {
    mainData,
    faqData,
    scheduleData,
    sessionsData,
    speakersData,
    sponsorsData,
    partnersData,
    organizingTeamData,
    teamLeadsData,
    teamData,
    cocData,
    navbarData,
  };
};
