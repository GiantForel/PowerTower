import { BaseAbility, registerAbility } from "../../../lib/dota_ts_adapter";
import { modifier_furion_frenzy_flask_ts } from "../../../abilities/heroes/furion/modifier_furion_frenzy_flask_ts";
//src\vscripts\modifiers\heroes\meepo\modifier_furion_frenzy_flask_ts.ts

@registerAbility()
export class furion_frenzy_flask_ts extends BaseAbility {

    caster: CDOTA_BaseNPC = this.GetCaster()
    funny_duration = this.GetSpecialValueFor("bonus_flask_duration")
    modifier_funny: string = "modifier_furion_frenzy_flask_ts"
    particle_buff: string = "particles/units/heroes/hero_ringmaster/funnel_cake_ground_anchors.vpcf"

    public static Precache(context: CScriptPrecacheContext) {
        //PrecacheResource("soundfile", "soundevents/game_sounds_heroes/game_sounds_brewmaster.vsndevts", context)
    }



    OnUpgrade(): void {
		this.funny_duration = this.GetSpecialValueFor("bonus_flask_duration");
	}

    OnSpellStart() {
        this.caster.EmitSound("Hero_Brewmaster.CinderBrew.Target")
        GameRules.SendCustomMessage("test", 1 , this.GetCaster().GetPlayerOwnerID())
        print("Furion frenzy flask used!")
        // Add modifier
        Timers.CreateTimer(0.01, ()=>{
        this.caster.AddNewModifier(this.caster, this, this.modifier_funny, { duration: this.funny_duration })
        });
    }
}