// Auto-generated code. Do not edit.
namespace myTiles {
    //% fixedInstance jres blockIdentity=images._tile
    export const transparency16 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const transparency8 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile1 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile2 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile3 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile4 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile5 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile6 = image.ofBuffer(hex``);

    helpers._registerFactory("tilemap", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "level3":
            case "level3":return tiles.createTilemap(hex`14000f00010104010104010101010101010404010104010101040401040404010404010401040404010101040401010104010101040401010401040104040401010104010101010401010401010101010401040101010104040104010404010401010401010404040401000000000000000000000000000000000401010100000000000000000000000000000000010104040000000000000000000000000000000004010404000000000004010401010102000002040401040100000000000103040304030100000104010401010201010402010104040104010000010401010104010401010401030103040304000004010401040104040401010101040401040100000401040401010404010104040301030103010000010401040401010101040401010101010104000004010101`, img`
. . . . . . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . . . . . 
. 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 . 
. 2 . . . . . . . . . . . . . . . . 2 . 
. 2 . . . . . . . . . . . . . . . . 2 . 
. 2 . . . . . . . . . . . . . . . . 2 . 
. 2 . . . . . 2 2 2 2 2 2 2 . . 2 2 2 . 
. 2 . . . . . 2 . . . . . 2 . . 2 . . . 
. 2 2 2 2 2 2 2 . . . . . 2 . . 2 . . . 
. . . . . . . . . . . . . 2 . . 2 . . . 
. . . . . . . . . . . . . 2 . . 2 . . . 
. . . . . . . . . . . . . 2 . . 2 . . . 
. . . . . . . . . . . . . 2 . . 2 . . . 
`, [myTiles.transparency8,myTiles.tile1,myTiles.tile2,myTiles.tile3,myTiles.tile4], TileScale.Eight);
        }
        return null;
    })

    helpers._registerFactory("tile", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "transparency16":return transparency16;
            case "transparency8":return transparency8;
            case "myTile":
            case "tile1":return tile1;
            case "myTile0":
            case "tile2":return tile2;
            case "myTile1":
            case "tile3":return tile3;
            case "myTile2":
            case "tile4":return tile4;
            case "myTile3":
            case "tile5":return tile5;
            case "myTile4":
            case "tile6":return tile6;
        }
        return null;
    })

}
// Auto-generated code. Do not edit.
