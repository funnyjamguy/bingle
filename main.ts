namespace SpriteKind {
    export const pProjectile = SpriteKind.create()
}
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mySprite.vx < 0) {
        mySprite2 = sprites.create(img`
            . . . . . . . . 
            . . . . . . . . 
            . . . c c . . . 
            . . c d d c . . 
            . . f b d c . . 
            . . . f c . . . 
            . . . . . . . . 
            . . . . . . . . 
            `, SpriteKind.pProjectile)
        mySprite2.setPosition(mySprite.x, mySprite.y)
        mySprite2.startEffect(effects.fire, 200)
        mySprite2.vx = -120
        scene.cameraShake(2, 100)
        music.play(music.melodyPlayable(music.smallCrash), music.PlaybackMode.UntilDone)
    } else if (mySprite.vx > 0) {
        mySprite2 = sprites.create(img`
            . . . . . . . . 
            . . . . . . . . 
            . . . c c . . . 
            . . c d d c . . 
            . . f b d c . . 
            . . . f c . . . 
            . . . . . . . . 
            . . . . . . . . 
            `, SpriteKind.pProjectile)
        mySprite2.setPosition(mySprite.x, mySprite.y)
        mySprite2.startEffect(effects.fire, 200)
        mySprite2.vx = 120
        scene.cameraShake(2, 100)
        music.play(music.melodyPlayable(music.smallCrash), music.PlaybackMode.UntilDone)
    }
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mySprite.vy == 0) {
        mySprite.vy += -180
    }
})
scene.onHitWall(SpriteKind.pProjectile, function (sprite, location) {
    sprites.destroy(sprite)
})
controller.down.onEvent(ControllerButtonEvent.Pressed, function () {
    if (controller.left.isPressed() == true) {
        slide = 1
        slideInvincibility = 1
        mySprite.setImage(img`
            . . . . . . . . . c c . f 2 . . 
            . . . . . . . . c b b c c . . . 
            . . . . . . . f b f b b b c . . 
            . . . c c . . f c b b f b b c . 
            . . . c . c . c f b b b b b c . 
            . . . c . . c c b f f c b c . . 
            . . . f . . . f b b c f f . . . 
            f c c c c c c c f c c . . . . . 
            `)
        controller.moveSprite(mySprite, 0, 0)
        mySprite.ax = -300
        timer.after(100, function () {
            slideInvincibility = 0
        })
        timer.after(500, function () {
            if (controller.A.isPressed() == false && mySprite.isHittingTile(CollisionDirection.Top) == false) {
                slide = 0
                mySprite.ax = 0
                controller.moveSprite(mySprite, 100, 0)
                mySprite.setImage(img`
                    . . 2 . . . . . 
                    . . f . . . . . 
                    c c c c c c c c 
                    c b b b b b b c 
                    c b f b b f b c 
                    f c b b b b c f 
                    f f f f f f f f 
                    . . c b b c . . 
                    . . f b b f . . 
                    . . f f f f . . 
                    . . c . . c . . 
                    . . c . . c . . 
                    . . c . . c . . 
                    . . c . . c . . 
                    . . c . . c . . 
                    . . f . . f . . 
                    `)
                mySprite.y += -8
            }
        })
    } else if (controller.right.isPressed() == true) {
        slide = 1
        slideInvincibility = 1
        mySprite.setImage(img`
            2 . . . . c c . . . . . . . . . 
            . f . c c b b c . . . . . . . . 
            . . c b b b f b f . . . . . . . 
            . c b b f b b c f . . c c . . . 
            . c b b b b b f c . c . c . . . 
            . . c b c f f b c c . . c . . . 
            . . . f f c b b f . . . f . . . 
            . . . . . c c f c c c c c c c f 
            `)
        controller.moveSprite(mySprite, 0, 0)
        mySprite.ax = 300
        timer.after(100, function () {
            slideInvincibility = 0
        })
        timer.after(500, function () {
            if (controller.A.isPressed() == false && mySprite.isHittingTile(CollisionDirection.Top) == false) {
                slide = 0
                mySprite.ax = 0
                controller.moveSprite(mySprite, 100, 0)
                mySprite.setImage(img`
                    . . 2 . . . . . 
                    . . f . . . . . 
                    c c c c c c c c 
                    c b b b b b b c 
                    c b f b b f b c 
                    f c b b b b c f 
                    f f f f f f f f 
                    . . c b b c . . 
                    . . f b b f . . 
                    . . f f f f . . 
                    . . c . . c . . 
                    . . c . . c . . 
                    . . c . . c . . 
                    . . c . . c . . 
                    . . c . . c . . 
                    . . f . . f . . 
                    `)
                mySprite.y += -8
            }
        })
    }
})
let slideInvincibility = 0
let slide = 0
let mySprite2: Sprite = null
let mySprite: Sprite = null
mySprite = sprites.create(img`
    . . 2 . . . . . 
    . . f . . . . . 
    c c c c c c c c 
    c b b b b b b c 
    c b f b b f b c 
    f c b b b b c f 
    f f f f f f f f 
    . . c b b c . . 
    . . f b b f . . 
    . . f f f f . . 
    . . c . . c . . 
    . . c . . c . . 
    . . c . . c . . 
    . . c . . c . . 
    . . c . . c . . 
    . . f . . f . . 
    `, SpriteKind.Player)
controller.moveSprite(mySprite, 100, 0)
mySprite.ay = 800
tiles.setCurrentTilemap(tileUtil.createSmallMap(tilemap`level3`))
tiles.placeOnTile(mySprite, tiles.getTileLocation(4, 9))
scene.setBackgroundColor(13)
