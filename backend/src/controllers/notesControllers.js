export function getAllNotes(req, res){
    res.status(200).json({
        msg:"you got 20 notes"
    })}

export function createNotes(req, res){
    res.status(201).json({
        msg:"created notes"
    })}
export function updateNotes(req, res){
    res.status(200).json({
        msg:"updates notes"
    })}
export function deleteNotes(req, res){
    res.status(200).json({
        msg:"deleted"
    })}

