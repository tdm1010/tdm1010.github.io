// Solo para probar en la Mac: usa el modelo de Apple, que corre en el equipo y no manda nada fuera.
// Lee un pedido JSON por renglón y contesta pedacitos JSON por renglón.
import Foundation
import FoundationModels
struct Turno: Codable { let role: String; let content: String }
struct Pedido: Codable { let id: Int; let system: String; let mensajes: [Turno] }
struct Sale: Codable { let id: Int; var t: String? = nil; var fin: Bool? = nil; var error: String? = nil }
let cerrojo = NSLock()
func manda(_ s: Sale) { cerrojo.lock(); FileHandle.standardOutput.write(try! JSONEncoder().encode(s)); FileHandle.standardOutput.write("\n".data(using: .utf8)!); cerrojo.unlock() }
let modelo = SystemLanguageModel(guardrails: .permissiveContentTransformations)
var tareas: [Task<Void, Never>] = []
while let r = readLine() {
  guard let p = try? JSONDecoder().decode(Pedido.self, from: Data(r.utf8)) else { continue }
  tareas.append(Task {
    var e: [Transcript.Entry] = [.instructions(.init(segments: [.text(.init(content: p.system))], toolDefinitions: []))]
    for m in p.mensajes.dropLast() { let s: [Transcript.Segment] = [.text(.init(content: m.content))]; e.append(m.role == "user" ? .prompt(.init(segments: s)) : .response(.init(assetIDs: [], segments: s))) }
    let s = LanguageModelSession(model: modelo, transcript: Transcript(entries: e))
    do { var ya = ""; for try await x in s.streamResponse(to: p.mensajes.last!.content, options: GenerationOptions(temperature: 0.4)) { let c = x.content; if c.hasPrefix(ya) { let d = String(c.dropFirst(ya.count)); if !d.isEmpty { manda(Sale(id: p.id, t: d)) } }; ya = c }; manda(Sale(id: p.id, fin: true)) }
    catch { manda(Sale(id: p.id, error: "\(error)")) }
  })
}
RunLoop.main.run()
