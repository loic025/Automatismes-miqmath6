import React, { useState, useEffect, useMemo } from "react"

// =====================
// RANDOM
// =====================
const rand = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min

// =====================
// AUTOMATISMES EDUSCOL 6e
// =====================
const automatismes = [
  {
    id: 1,
    groupe: "Nombres entiers et décimaux",
    titre:
      "1. Restituer automatiquement les relations entre fractions décimales et 1 : 1 = 10/10 = 100/100 = 1000/1000 ; 1/10 = 10/100 = 100/1000 ; etc.",
    generateur: () => ({
      question: "1 = 10/10 = 100/100 = ...",
      reponse: "1000/1000",
    }),
  },
  {
    id: 2,
    groupe: "Nombres entiers et décimaux",
    titre: "2. Restituer automatiquement les équivalences : 1/10 = 0,1 ; 1/100 = 0,01 ; 1/1000 = 0,001.",
    generateur: () => ({
      question: "1/10 = ?",
      reponse: "0,1",
    }),
  },
  {
    id: 3,
    groupe: "Nombres entiers et décimaux",
    titre: "3. Passer d’une fraction décimale ou somme de fractions décimales à une écriture décimale, et inversement.",
    generateur: () => ({
      question: "3/10 en écriture décimale",
      reponse: "0,3",
    }),
  },

  {
    id: 4,
    groupe: "Nombres entiers et décimaux",
    titre: "4. Multiplier automatiquement un nombre décimal par 1, 10, 100 ou 1 000.",
    generateur: () => {
      const n = rand(1, 999)
      const f = [10, 100, 1000][rand(0, 2)]
      return {
        question: `${n} × ${f}`,
        reponse: String(n * f),
      }
    },
  },

  {
    id: 5,
    groupe: "Nombres entiers et décimaux",
    titre: "5. Diviser automatiquement un nombre décimal par 1, 10, 100 ou 1 000.",
    generateur: () => {
      const n = rand(10, 999)
      const f = [10, 100, 1000][rand(0, 2)]
      return {
        question: `${n} ÷ ${f}`,
        reponse: String(n / f),
      }
    },
  },

  // ================= FRACTIONS =================
  {
    id: 6,
    groupe: "Fractions",
    titre: "6. Reconnaître une fraction sur des représentations variées.",
    generateur: () => ({
      question: "Quelle fraction représente la moitié ?",
      reponse: "1/2",
    }),
  },

  {
    id: 7,
    groupe: "Fractions",
    titre: "7. Connaître des relations entre 1/4, 1/2, 3/4 et 1 et compléter automatiquement des égalités à trous.",
    generateur: () => {
      const x = ["1/4", "1/2", "3/4"][rand(0, 2)]
      return {
        question: `${x} de 1`,
        reponse: x,
      }
    },
  },

  {
    id: 8,
    groupe: "Fractions",
    titre: "8. Passer automatiquement d’une écriture fractionnaire à une écriture décimale, et inversement, dans les cas usuels.",
    generateur: () => ({
      question: "1/2 en décimal",
      reponse: "0,5",
    }),
  },

  {
    id: 9,
    groupe: "Fractions",
    titre: "9. Réactiver diviseurs, multiples et tables de multiplication pour le calcul sur les fractions.",
    generateur: () => {
      const n = rand(6, 12)
      return {
        question: `2/3 de ${n}`,
        reponse: String((2 * n) / 3),
      }
    },
  },

  {
    id: 10,
    groupe: "Fractions",
    titre: "10. Calculer une fraction simple d’une quantité : par exemple 2/3 de 12 œufs ou 3/4 de 10 m.",
    generateur: () => {
      const n = rand(6, 12)
      return {
        question: `2/3 de ${n}`,
        reponse: String((2 * n) / 3),
      }
    },
  },

  // ================= LONGUEURS =================
  {
    id: 11,
    groupe: "Longueurs",
    titre: "11. Connaître les préfixes du kilo- au milli- et les relations entre le mètre, ses multiples et ses sous-multiples.",
    generateur: () => ({
      question: "1 km = ? m",
      reponse: "1000",
    }),
  },

  {
    id: 12,
    groupe: "Longueurs",
    titre: "12. Connaître les relations entre deux unités successives du système décimal, par exemple 1 dm = 10 cm et 1 cm = 0,1 dm.",
    generateur: () => ({
      question: "1 dm = ? cm",
      reponse: "10",
    }),
  },

  {
    id: 13,
    groupe: "Longueurs",
    titre: "13. Convertir en mètre une longueur donnée dans une autre unité, et inversement.",
    generateur: () => {
      const m = rand(1, 10)
      return {
        question: `${m} m = ? cm`,
        reponse: String(m * 100),
      }
    },
  },

  {
    id: 14,
    groupe: "Longueurs",
    titre: "14. Utiliser le compas comme outil de report de longueurs.",
    generateur: () => {
      const m = rand(1, 10)
      return {
        question: `${m} m = ? cm`,
        reponse: String(m * 100),
      }
    },
  },

  {
    id: 15,
    groupe: "Longueurs",
    titre: "15. Savoir que le périmètre est la longueur du contour et calculer le périmètre d’un carré ou d’un rectangle.",
    generateur: () => {
      const m = rand(1, 10)
      return {
        question: `${m} m = ? cm`,
        reponse: String(m * 100),
      }
    },
  },

  // ================= AIRES =================
  {
    id: 16,
    groupe: "Aires",
    titre: "16. Comparer des aires sans mesure, par superposition, découpage ou recollement.",
    generateur: () => ({
      question: "1 m² = ? dm²",
      reponse: "100",
    }),
  },

  {
    id: 17,
    groupe: "Aires",
    titre: "17. Connaître 1 cm², 1 dm² et 1 m² comme aires de carrés unités.",
    generateur: () => {
      const c = rand(2, 10)
      return {
        question: `côté ${c}`,
        reponse: String(c * c),
      }
    },
  },

  {
    id: 18,
    groupe: "Aires",
    titre: "18. Déterminer l’aire d’une surface sur un quadrillage composé de carreaux de 1 cm de côté.",
    generateur: () => {
      const c = rand(2, 10)
      return {
        question: `côté ${c}`,
        reponse: String(c * c),
      }
    },
  },

  {
    id: 19,
    groupe: "Aires",
    titre: "19. Connaître les relations : 1 m² = 100 dm² et 1 dm² = 100 cm².",
    generateur: () => {
      const c = rand(2, 10)
      return {
        question: `côté ${c}`,
        reponse: String(c * c),
      }
    },
  },

  {
    id: 20,
    groupe: "Aires",
    titre: "20. Mémoriser que 1 cm² = 0,01 dm² et que 1 dm² = 0,01 m².",
    generateur: () => {
      const c = rand(2, 10)
      return {
        question: `côté ${c}`,
        reponse: String(c * c),
      }
    },
  },

  // ================= TEMPS =================
  {
    id: 21,
    groupe: "Temps et durée",
    titre: "21. Lire l’heure sur un cadran à aiguilles ou sur un affichage digital.",
    generateur: () => ({
      question: "1 heure = ? minutes",
      reponse: "60",
    }),
  },

  {
    id: 22,
    groupe: "Temps et durée",
    titre: "22. Placer les aiguilles pour qu’une horloge indique une heure donnée.",
    generateur: () => ({
      question: "1/2 heure = ? minutes",
      reponse: "30",
    }),
  },

  {
    id: 23,
    groupe: "Temps et durée",
    titre: "23. Connaître les unités de mesure de durées : jour, heure, minute, seconde, et leurs relations.",
    generateur: () => ({
      question: "1/2 heure = ? minutes",
      reponse: "30",
    }),
  },

  {
    id: 24,
    groupe: "Temps et durée",
    titre: "24. Connaître le nombre de jours dans une année, le nombre d’années dans un siècle et dans un millénaire.",
    generateur: () => ({
      question: "1/2 heure = ? minutes",
      reponse: "30",
    }),
  },

  {
    id: 25,
    groupe: "Temps et durée",
    titre: "25. Savoir qu’une demi-heure = 30 min, un quart d’heure = 15 min et trois quarts d’heure = 45 min.",
    generateur: () => ({
      question: "1/2 heure = ? minutes",
      reponse: "30",
    }),
  },

  // ================= DONNÉES =================
  {
    id: 26,
    groupe: "Organisation et données",
    titre: "26. Lire un tableau, un diagramme en barres, un diagramme circulaire ou une courbe dans des cas simples.",
    generateur: () => ({
      question: "Lire un tableau simple",
      reponse: "Interprétation",
    }),
  },

  // ================= PROPORTIONNALITÉ =================
  {
    id: 27,
    groupe: "Proportionnalité",
    titre: "27. Repérer des relations multiplicatives simples : double, quadruple, moitié, tiers, quart.",
    generateur: () => {
      const n = rand(2, 20)
      return {
        question: `double de ${n}`,
        reponse: String(n * 2),
      }
    },
  },

  {
    id: 28,
    groupe: "Proportionnalité",
    titre: "28. Associer les expressions « 4 fois plus grand », « 4 fois plus petit », « 5 fois plus », « 5 fois moins » à une multiplication ou une division.",
    generateur: () => {
      const n = rand(2, 20)
      return {
        question: `double de ${n}`,
        reponse: String(n * 2),
      }
    },
  },

  // ================= GÉOMÉTRIE =================
  {
    id: 29,
    groupe: "Configurations planes",
    titre: "29. Connaître le lexique et le codage des objets de base de la géométrie plane : angle droit, longueurs égales, angles égaux.",
    generateur: () => ({
      question: "Combien de côtés a un carré ?",
      reponse: "4",
    }),
  },

  {
    id: 30,
    groupe: "Configurations planes",
    titre: "30. Reconnaître un carré, un rectangle, un triangle.",
    generateur: () => ({
      question: "Combien de côtés a un carré ?",
      reponse: "4",
    }),
  },

  {
    id: 31,
    groupe: "Configurations planes",
    titre: "31. Reconnaître si une figure possède un ou plusieurs axes de symétrie.",
    generateur: () => ({
      question: "Combien de côtés a un carré ?",
      reponse: "4",
    }),
  },

  {
    id: 32,
    groupe: "Configurations planes",
    titre: "32. Coder des angles droits et des longueurs égales.",
    generateur: () => ({
      question: "Combien de côtés a un carré ?",
      reponse: "4",
    }),
  },


  // ================= ESPACE =================
  {
    id: 33,
    groupe: "Vision dans l’espace",
    titre: "33. Identifier les pyramides, boules, cubes, cylindres, pavés, cônes et prismes droits dans un ensemble de solides.",
    generateur: () => ({
      question: "Cite un solide",
      reponse: "cube, cylindre, pyramide",
    }),
  },

  // ================= CALCUL MENTAL =================
  {
    id: 34,
    groupe: "Calcul mental",
    titre: "34. Ajouter ou soustraire un nombre entier à un nombre décimal lorsqu’il n’y a pas de retenue.",
    generateur: () => ({
      question: "Cite un solide",
      reponse: "cube, cylindre, pyramide",
    }),
  },

  {
    id: 35,
    groupe: "Calcul mental",
    titre: "35. Ajouter un nombre entier à un nombre décimal lorsqu’il y a une retenue.",
    generateur: () => ({
      question: "Cite un solide",
      reponse: "cube, cylindre, pyramide",
    }),
  },

  {
    id: 36,
    groupe: "Calcul mental",
    titre: "36. Multiplier un nombre décimal par 10, 100 ou 1 000.",
    generateur: () => ({
      question: "Cite un solide",
      reponse: "cube, cylindre, pyramide",
    }),
  },

  {
    id: 37,
    groupe: "Calcul mental",
    titre: "37. Diviser un nombre décimal par 10, 100 ou 1 000.",
    generateur: () => ({
      question: "Cite un solide",
      reponse: "cube, cylindre, pyramide",
    }),
  },

  {
    id: 38,
    groupe: "Calcul mental",
    titre: "38. Connaître des faits numériques usuels avec des entiers.",
    generateur: () => ({
      question: "Cite un solide",
      reponse: "cube, cylindre, pyramide",
    }),
  },

  {
    id: 39,
    groupe: "Calcul mental",
    titre: "39. Connaître la moitié des nombres impairs jusqu’à 15.",
    generateur: () => ({
      question: "Cite un solide",
      reponse: "cube, cylindre, pyramide",
    }),
  },

  {
    id: 40,
    groupe: "Calcul mental",
    titre: "40. Connaître quelques relations entre des fractions usuelles.",
    generateur: () => ({
      question: "Cite un solide",
      reponse: "cube, cylindre, pyramide",
    }),
  },

  {
    id: 41,
    groupe: "Calcul mental",
    titre: "41. Connaître l’écriture décimale de fractions usuelles.",
    generateur: () => ({
      question: "Cite un solide",
      reponse: "cube, cylindre, pyramide",
    }),
  },

  {
    id: 42,
    groupe: "Calcul mental",
    titre: "42. Ajouter deux nombres décimaux inférieurs à 10 avec au plus un chiffre après la virgule.",
    generateur: () => ({
      question: "Cite un solide",
      reponse: "cube, cylindre, pyramide",
    }),
  },

  {
    id: 43,
    groupe: "Calcul mental",
    titre: "43. Ajouter ou soustraire 8, 9, 18, 19, 28, 29, …, 98 ou 99 à un nombre.",
    generateur: () => ({
      question: "Cite un solide",
      reponse: "cube, cylindre, pyramide",
    }),
  },

  {
    id: 44,
    groupe: "Calcul mental",
    titre: "44. Multiplier un nombre entier inférieur à 10 de dizaines, centaines ou milliers par un nombre entier inférieur à 10 de dizaines, centaines ou milliers.",
    generateur: () => ({
      question: "Cite un solide",
      reponse: "cube, cylindre, pyramide",
    }),
  },

  {
    id: 45,
    groupe: "Calcul mental",
    titre: "45. Utiliser la distributivité de la multiplication par rapport à l’addition dans des cas simples.",
    generateur: () => ({
      question: "Cite un solide",
      reponse: "cube, cylindre, pyramide",
    }),
  },

  {
    id: 46,
    groupe: "Calcul mental",
    titre: "46. Calculer le double d’un nombre décimal dans des cas simples.",
    generateur: () => ({
      question: "Cite un solide",
      reponse: "cube, cylindre, pyramide",
    }),
  },

  {
    id: 47,
    groupe: "Calcul mental",
    titre: "47. Calculer la moitié d’un nombre décimal dans des cas simples.",
    generateur: () => ({
      question: "Cite un solide",
      reponse: "cube, cylindre, pyramide",
    }),
  },

  {
    id: 48,
    groupe: "Calcul mental",
    titre: "48. Diviser un nombre entier par 4 ou par 8.",
    generateur: () => ({
      question: "Cite un solide",
      reponse: "cube, cylindre, pyramide",
    }),
  },

  {
    id: 49,
    groupe: "Calcul mental",
    titre: "49. Multiplier un nombre décimal par 5.",
    generateur: () => ({
      question: "Cite un solide",
      reponse: "cube, cylindre, pyramide",
    }),
  },

  {
    id: 50,
    groupe: "Calcul mental",
    titre: "50. Multiplier un nombre décimal par 50.",
    generateur: () => ({
      question: "Cite un solide",
      reponse: "cube, cylindre, pyramide",
    }),
  },
]

// =====================
// GROUPES (ONGLETS)
// =====================
const groupes = [
  "Nombres entiers et décimaux",
  "Fractions",
  "Longueurs",
  "Aires",
  "Temps et durée",
  "Organisation et données",
  "Proportionnalité",
  "Configurations planes",
  "Vision dans l’espace",
  "Calcul mental",
]

// =====================
// APP
// =====================
export default function App() {
  const [onglet, setOnglet] = useState(groupes[0])
  const [selection, setSelection] = useState([])
  const [temps, setTemps] = useState(10)
  const [mode, setMode] = useState(false)
  const [index, setIndex] = useState(0)

  const visibles = automatismes.filter((a) => a.groupe === onglet)

  const seance = selection.map((id) =>
    automatismes.find((a) => a.id === id)
  )

  const question =
    mode && seance[index]
      ? seance[index].generateur()
      : null

  useEffect(() => {
    if (!mode) return
    const t = setTimeout(() => {
      setIndex((i) => i + 1)
    }, temps * 1000)
    return () => clearTimeout(t)
  }, [mode, index, temps])

  if (mode) {
    if (index >= seance.length) {
      return (
        <div style={{ padding: 40 }}>
          <h1>Fin de séance 🎉</h1>
          <button onClick={() => setMode(false)}>
            Revenir
          </button>
        </div>
      )
    }

    return (
      <div
        style={{
          padding: 40,
          fontSize: 40,
          textAlign: "center",
        }}
      >
        <div>{question?.question}</div>
        <div style={{ marginTop: 20, fontSize: 30 }}>
          Réponse : {question?.reponse}
        </div>
      </div>
    )
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Automatismes 6e</h1>

      {/* ONGLET */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {groupes.map((g) => (
          <button
            key={g}
            onClick={() => setOnglet(g)}
            style={{
              padding: 8,
              background: onglet === g ? "black" : "#eee",
              color: onglet === g ? "white" : "black",
            }}
          >
            {g}
          </button>
        ))}
      </div>

      {/* TEMPS */}
      <div style={{ marginTop: 20 }}>
        Temps par question :
        <input
          type="number"
          value={temps}
          onChange={(e) => setTemps(Number(e.target.value))}
          style={{ marginLeft: 10, width: 60 }}
        />
        sec
      </div>

      {/* LISTE */}
      <div style={{ marginTop: 20 }}>
        {visibles.map((a) => (
          <div key={a.id}>
            <label>
              <input
                type="checkbox"
                checked={selection.includes(a.id)}
                onChange={() =>
                  setSelection((s) =>
                    s.includes(a.id)
                      ? s.filter((x) => x !== a.id)
                      : [...s, a.id]
                  )
                }
              />
              {a.titre}
            </label>
          </div>
        ))}
      </div>

      <button
        style={{ marginTop: 20 }}
        disabled={selection.length === 0}
        onClick={() => {
          setIndex(0)
          setMode(true)
        }}
      >
        ▶ Lancer séance
      </button>
    </div>
  )
}