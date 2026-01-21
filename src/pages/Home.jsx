import React, { useState } from "react";
import { Box, Typography, Container } from "@mui/material";
import { useTheme, alpha } from "@mui/material/styles";
import demaLogo from "../assets/dema_logo.jpg";
import { allEvents, getEventImage } from "../data/eventsData";
import cmlImg from "../assets/partners/homepage_DEMA_CML_2025_1.png";
import isacaImg from "../assets/partners/homepage_DEMA_ISACA_2025_1.png";
import microsoftImg from "../assets/partners/homepage_DEMA_Microsoft_2025_1.jpg";
import tmuImg from "../assets/partners/homepage_DEMA_TMU_2025_1.png";
import utmccImg from "../assets/partners/homepage_DEMA_UTMCC_2025_1.png";
import yorkuImg from "../assets/partners/homepage_DEMA_YorkU_2025_1.png";

export default function Home() {
  const theme = useTheme();
  const [expandedPartner, setExpandedPartner] = useState(null);
  const [expandedEvent, setExpandedEvent] = useState(null);
  const [expandedBenefit, setExpandedBenefit] = useState(null);

  return (
    <Box
      sx={{ bgcolor: "#ffffff", color: "text.primary", overflowX: "hidden" }}
    >
      {/* ========== HERO ========== */}
      <Box
        sx={{
          background: theme.palette.primary.main,
          color: "white",
          py: { xs: 12, md: 18 },
          position: "relative",
          borderRadius: "24px",
          mx: 2,
          mt: 2,
          overflow: "hidden",
        }}
      >
        <Container maxWidth="lg">
          <Box
            component="img"
            src={demaLogo}
            alt="DEMA"
            sx={{ height: 60, width: "auto", mb: 8 }}
          />
          <Typography
            sx={{
              fontSize: { xs: "2.8rem", sm: "3.5rem", md: "4.5rem" },
              fontWeight: 900,
              lineHeight: 1.1,
              mb: 4,
              maxWidth: 900,
            }}
          >
            Where Digital Leaders Connect
          </Typography>
          <Typography
            sx={{
              fontSize: { xs: "1rem", md: "1.2rem" },
              maxWidth: 700,
              lineHeight: 1.7,
              fontWeight: 400,
              mb: 10,
              opacity: 0.95,
            }}
          >
            Join DEMA and become part of Canada's most ambitious digital
            enterprise community. Network, learn, and build with industry
            leaders.
          </Typography>
          <Box sx={{ display: "flex", gap: 3, flexWrap: "wrap" }}>
            <Box
              sx={{
                px: 8,
                py: 3,
                borderRadius: "24px",
                background: "white",
                color: theme.palette.primary.main,
                fontWeight: 700,
                fontSize: "1rem",
                cursor: "pointer",
                transition: "all 0.3s",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: "0 12px 32px rgba(0,0,0,0.2)",
                },
              }}
            >
              Join Now
            </Box>
            <Box
              sx={{
                px: 8,
                py: 3,
                borderRadius: "24px",
                border: "2px solid white",
                color: "white",
                fontWeight: 700,
                fontSize: "1rem",
                cursor: "pointer",
                transition: "all 0.3s",
                "&:hover": {
                  background: "rgba(255,255,255,0.15)",
                  transform: "translateY(-4px)",
                },
              }}
            >
              Learn More
            </Box>
          </Box>
        </Container>
      </Box>

      {/* ========== WHY DEMA ========== */}
      <Box sx={{ py: { xs: 12, md: 16 } }}>
        <Container maxWidth="lg">
          <Typography
            sx={{
              fontSize: { xs: "2rem", md: "2.5rem" },
              fontWeight: 900,
              mb: 3,
              color: theme.palette.primary.main,
            }}
          >
            Why Join DEMA?
          </Typography>
          <Typography
            sx={{
              fontSize: "1.05rem",
              color: "text.secondary",
              mb: 10,
              maxWidth: 650,
              lineHeight: 1.6,
            }}
          >
            Discover the benefits and opportunities that await you as a member
            of DEMA
          </Typography>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" },
              gap: 5,
            }}
          >
            {[
              {
                title: "Network with Leaders",
                description:
                  "Connect with digital innovators and industry professionals from top companies across Canada",
                details:
                  "Access to exclusive networking events, mentorship programs, and professional connections",
              },
              {
                title: "Learn & Grow",
                description:
                  "Gain cutting-edge knowledge through workshops, seminars, and hands-on training sessions",
                details:
                  "Learn from industry experts about emerging technologies, digital transformation, and best practices",
              },
              {
                title: "Build Your Portfolio",
                description:
                  "Work on real-world projects and showcase your skills to potential employers",
                details:
                  "Collaborate with peers, contribute to meaningful initiatives, and build impressive case studies",
              },
              {
                title: "Career Advancement",
                description:
                  "Access job opportunities and guidance from experienced mentors in your field",
                details:
                  "Get resume reviews, interview prep, and direct connections to hiring managers at partner companies",
              },
            ].map((benefit, i) => (
              <Box
                key={i}
                onClick={() =>
                  setExpandedBenefit(expandedBenefit === i ? null : i)
                }
                sx={{
                  p: 6,
                  borderRadius: "24px",
                  background: "white",
                  border: "1px solid rgba(0,0,0,0.08)",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
                  cursor: "pointer",
                  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                  transform: expandedBenefit === i ? "scale(1.02)" : "scale(1)",
                  "&:hover": {
                    boxShadow: "0 16px 32px rgba(0,0,0,0.1)",
                    transform: "translateY(-4px)",
                  },
                }}
              >
                <Typography
                  sx={{
                    fontSize: "1.3rem",
                    fontWeight: 800,
                    mb: 2,
                    color: theme.palette.primary.main,
                  }}
                >
                  {benefit.title}
                </Typography>
                <Typography
                  sx={{
                    fontSize: "0.95rem",
                    color: "text.secondary",
                    lineHeight: 1.7,
                    mb: 3,
                  }}
                >
                  {benefit.description}
                </Typography>
                {expandedBenefit === i && (
                  <Box
                    sx={{
                      pt: 3,
                      borderTop: `2px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "0.9rem",
                        color: theme.palette.primary.main,
                        fontWeight: 600,
                        lineHeight: 1.6,
                      }}
                    >
                      {benefit.details}
                    </Typography>
                  </Box>
                )}
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ========== PARTNERS SHOWCASE ========== */}
      <Box sx={{ py: { xs: 12, md: 16 } }}>
        <Container maxWidth="lg">
          <Typography
            sx={{
              fontSize: { xs: "2rem", md: "2.5rem" },
              fontWeight: 900,
              mb: 3,
              color: theme.palette.primary.main,
            }}
          >
            Trusted by Industry Leaders
          </Typography>
          <Typography
            sx={{
              fontSize: "1.05rem",
              color: "text.secondary",
              mb: 10,
              maxWidth: 650,
              lineHeight: 1.6,
            }}
          >
            Explore our partnerships and see how DEMA connects you with leading
            organizations
          </Typography>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                md: "repeat(3, 1fr)",
              },
              gap: 5,
            }}
          >
            {[
              {
                img: microsoftImg,
                name: "Microsoft",
                role: "Cloud & AI Partner",
              },
              { img: isacaImg, name: "ISACA", role: "Governance & Security" },
              { img: cmlImg, name: "CML", role: "Digital Strategy" },
              { img: tmuImg, name: "Toronto Metropolitan", role: "Education" },
              {
                img: yorkuImg,
                name: "York University",
                role: "Academic Partner",
              },
              {
                img: utmccImg,
                name: "UTM Computer Science",
                role: "Tech Innovation",
              },
            ].map((p, i) => (
              <Box
                key={i}
                onClick={() =>
                  setExpandedPartner(expandedPartner === i ? null : i)
                }
                sx={{
                  aspectRatio: "1",
                  background: `url('${p.img}') center/contain no-repeat rgba(245,245,245,1)`,
                  borderRadius: "24px",
                  cursor: "pointer",
                  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                  position: "relative",
                  overflow: "hidden",
                  boxShadow:
                    expandedPartner === i
                      ? "0 24px 48px rgba(0,0,0,0.12)"
                      : "0 6px 16px rgba(0,0,0,0.08)",
                  transform: expandedPartner === i ? "scale(1.08)" : "scale(1)",
                  display: "flex",
                  alignItems: "flex-end",
                  justifyContent: "center",
                  p: 3,
                  border: "1px solid rgba(0,0,0,0.05)",
                  "&::before": {
                    content: '""',
                    position: "absolute",
                    inset: 0,
                    background:
                      expandedPartner === i
                        ? `linear-gradient(180deg, transparent 40%, ${alpha(theme.palette.primary.main, 0.85)} 100%)`
                        : "transparent",
                    transition: "all 0.4s",
                    pointerEvents: "none",
                  },
                }}
              >
                {expandedPartner === i && (
                  <Box
                    sx={{
                      position: "relative",
                      zIndex: 1,
                      textAlign: "center",
                      color: "white",
                    }}
                  >
                    <Typography
                      sx={{
                        fontWeight: 800,
                        fontSize: "1.2rem",
                        mb: 0.5,
                      }}
                    >
                      {p.name}
                    </Typography>
                    <Typography sx={{ fontSize: "0.9rem", opacity: 0.95 }}>
                      {p.role}
                    </Typography>
                  </Box>
                )}
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ========== HIGHLIGHTS SECTION ========== */}
      <Box
        sx={{
          py: { xs: 12, md: 14 },
          background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.08)} 0%, ${alpha(theme.palette.secondary.main, 0.05)} 100%)`,
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
              gap: 6,
            }}
          >
            {[
              { label: "Events Hosted", value: "40+" },
              { label: "Active Members", value: "1000+" },
              { label: "Partner Companies", value: "20+" },
            ].map((item, i) => (
              <Box
                key={i}
                sx={{
                  p: 6,
                  borderRadius: "20px",
                  background: "white",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
                  textAlign: "center",
                  transition: "all 0.3s",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 12px 28px rgba(0,0,0,0.1)",
                  },
                }}
              >
                <Typography
                  sx={{
                    fontSize: "3rem",
                    fontWeight: 900,
                    color: theme.palette.secondary.main,
                    mb: 2,
                  }}
                >
                  {item.value}
                </Typography>
                <Typography
                  sx={{
                    fontSize: "1rem",
                    color: "text.secondary",
                    fontWeight: 600,
                    letterSpacing: "0.5px",
                  }}
                >
                  {item.label}
                </Typography>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ========== FEATURED EVENTS ========== */}
      <Box sx={{ py: { xs: 12, md: 16 } }}>
        <Container maxWidth="lg">
          <Typography
            sx={{
              fontSize: { xs: "2rem", md: "2.5rem" },
              fontWeight: 900,
              mb: 3,
              color: theme.palette.primary.main,
            }}
          >
            Latest Events
          </Typography>
          <Typography
            sx={{
              fontSize: "1.05rem",
              color: "text.secondary",
              mb: 10,
              maxWidth: 650,
              lineHeight: 1.6,
            }}
          >
            Connect with industry experts and build your professional network
            through our community events
          </Typography>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
              gap: 5,
            }}
          >
            {allEvents.past.slice(0, 6).map((event, idx) => (
              <Box
                key={idx}
                onClick={() =>
                  setExpandedEvent(expandedEvent === idx ? null : idx)
                }
                sx={{
                  borderRadius: "24px",
                  overflow: "hidden",
                  boxShadow: "0 6px 16px rgba(0,0,0,0.08)",
                  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                  cursor: "pointer",
                  border: "1px solid rgba(0,0,0,0.05)",
                  transform: expandedEvent === idx ? "scale(1.05)" : "scale(1)",
                  "&:hover": {
                    boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                    transform:
                      expandedEvent === idx
                        ? "scale(1.05)"
                        : "translateY(-8px)",
                  },
                }}
              >
                <Box
                  sx={{
                    height: 220,
                    background: `url('${getEventImage(event.image)}') center/cover`,
                  }}
                />
                <Box sx={{ p: 5, background: "white" }}>
                  <Typography
                    sx={{
                      fontSize: "1.25rem",
                      fontWeight: 800,
                      mb: 2,
                      color: theme.palette.primary.main,
                    }}
                  >
                    {event.title}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "0.95rem",
                      color: "text.secondary",
                      lineHeight: 1.7,
                    }}
                  >
                    {event.description}
                  </Typography>
                  {expandedEvent === idx && (
                    <Box
                      sx={{
                        mt: 4,
                        pt: 4,
                        borderTop: `1px solid ${alpha("#000", 0.1)}`,
                      }}
                    >
                      <Typography
                        sx={{
                          fontSize: "0.9rem",
                          color: theme.palette.primary.main,
                          fontWeight: 700,
                          textTransform: "uppercase",
                          letterSpacing: "1px",
                        }}
                      >
                        Learn More
                      </Typography>
                    </Box>
                  )}
                </Box>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ========== COMMUNITY IMPACT ========== */}
      <Box
        sx={{
          py: { xs: 12, md: 16 },
          background: `linear-gradient(135deg, ${alpha(theme.palette.secondary.main, 0.1)} 0%, ${alpha(theme.palette.primary.main, 0.05)} 100%)`,
        }}
      >
        <Container maxWidth="lg">
          <Typography
            sx={{
              fontSize: { xs: "2rem", md: "2.5rem" },
              fontWeight: 900,
              mb: 3,
              color: theme.palette.primary.main,
              textAlign: "center",
            }}
          >
            Our Community Impact
          </Typography>
          <Typography
            sx={{
              fontSize: "1.05rem",
              color: "text.secondary",
              mb: 10,
              maxWidth: "100%",
              lineHeight: 1.6,
              textAlign: "center",
            }}
          >
            See what DEMA members are achieving together
          </Typography>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(4, 1fr)" },
              gap: 4,
            }}
          >
            {[
              {
                stat: "5000+",
                label: "Professional Connections",
              },
              {
                stat: "150+",
                label: "Workshops & Seminars",
              },
              {
                stat: "89%",
                label: "Employment Success Rate",
              },
              {
                stat: "30+",
                label: "Industry Mentors",
              },
            ].map((item, i) => (
              <Box
                key={i}
                sx={{
                  p: 5,
                  borderRadius: "20px",
                  background: "white",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
                  textAlign: "center",
                  border: "1px solid rgba(0,0,0,0.05)",
                  transition: "all 0.3s",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 12px 28px rgba(0,0,0,0.1)",
                  },
                }}
              >
                <Typography
                  sx={{
                    fontSize: "2.5rem",
                    fontWeight: 900,
                    color: theme.palette.secondary.main,
                    mb: 2,
                  }}
                >
                  {item.stat}
                </Typography>
                <Typography
                  sx={{
                    fontSize: "0.95rem",
                    color: "text.secondary",
                    fontWeight: 600,
                  }}
                >
                  {item.label}
                </Typography>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ========== FINAL CTA ========== */}
      <Box
        sx={{
          background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${alpha(theme.palette.primary.main, 0.85)} 100%)`,
          color: "white",
          py: { xs: 12, md: 14 },
          textAlign: "center",
          position: "relative",
          borderRadius: "24px",
          mx: 2,
          my: 2,
          overflow: "hidden",
        }}
      >
        <Container maxWidth="md">
          <Typography
            sx={{
              fontSize: { xs: "2.2rem", md: "3.2rem" },
              fontWeight: 900,
              mb: 4,
              lineHeight: 1.15,
            }}
          >
            Ready to Join DEMA?
          </Typography>
          <Typography
            sx={{
              fontSize: "1.1rem",
              mb: 10,
              lineHeight: 1.8,
              opacity: 0.95,
            }}
          >
            Become part of Canada's most ambitious community of digital leaders.
            Start your journey today.
          </Typography>
          <Box
            sx={{
              px: 8,
              py: 3.5,
              borderRadius: "24px",
              background: "white",
              color: theme.palette.primary.main,
              fontWeight: 700,
              fontSize: "1rem",
              display: "inline-block",
              cursor: "pointer",
              transition: "all 0.3s",
              "&:hover": {
                transform: "translateY(-4px)",
                boxShadow: "0 16px 48px rgba(0,0,0,0.25)",
              },
            }}
          >
            Get Started
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
