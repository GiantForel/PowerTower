import { BaseAbility, registerAbility } from "../../../lib/dota_ts_adapter";
import { modifier_furion_summon_ts } from "../../../abilities/heroes/furion/modifier_furion_summon_ts";
//LinkLuaModifier("modifier_furion_summon_ts", "../../../abilities/heroes/furion/modifier_furion_summon_ts", LuaModifierMotionType.NONE)
//declare function LinkLuaModifier(className: string, filePath: string, luaModifierType: LuaModifierType): void;

@registerAbility()
export class furion_summon_ts extends BaseAbility {
	nFXIndex?: ParticleID;
    GetAudioSummon(): string{
		let abilitysound:string = "sounds/ambient/mega_horn_radiant.vsnd"
	return abilitysound
	}

    GetAOERadius() {
        return this.GetSpecialValueFor( "area_of_effect" );
    }

    IsHiddenWhenStolen(){
    return true
    }

    GetEffectAttachType(): ParticleAttachment {
		return ParticleAttachment.ABSORIGIN_FOLLOW;
	}

    OnSpellStart()
    {
    let area_of_effect = this.GetSpecialValueFor( "area_of_effect" )
	let max_treants = this.GetSpecialValueFor( "max_treants" )
	let duration = this.GetSpecialValueFor( "duration" )

	let vTargetPosition = this.GetCursorPosition()
	let trees = GridNav.GetAllTreesAroundPoint( vTargetPosition, area_of_effect, true )

	let nTreeCount = trees.length

	this.nFXIndex = ParticleManager.CreateParticle( 
		"particles/units/heroes/hero_furion/furion_force_of_nature_cast.vpcf",
		ParticleAttachment.CUSTOMORIGIN,
		this.GetCaster(),
		)
	ParticleManager.SetParticleControlEnt( 
		this.nFXIndex, 
		0,
		this.GetCaster(),
		ParticleAttachment.POINT_FOLLOW, 
		"attach_staff_base", 
		this.GetCaster().GetOrigin(), 
		true 
	)
	//ParticleManager.SetParticleControl( this.nFXIndex, 0, this.GetCaster().GetAbsOrigin() )	
	ParticleManager.SetParticleControl( this.nFXIndex, 1, vTargetPosition )
	ParticleManager.SetParticleControl( this.nFXIndex, 2, Vector( area_of_effect, 0, 0 ) )
	ParticleManager.ReleaseParticleIndex( this.nFXIndex )

	GridNav.DestroyTreesAroundPoint( vTargetPosition, area_of_effect, true )

	if (nTreeCount == 0)
    {
        // let hTreant = CreateUnitByName( "treants_f", vTargetPosition, true, this.GetCaster(), this.GetCaster().GetOwner(), this.GetCaster().GetTeamNumber() )
        // if (hTreant != undefined){
		// 	hTreant.SetControllableByPlayer( this.GetCaster().GetPlayerOwnerID(), false )
		// 	hTreant.SetOwner( this.GetCaster() )

		// 	let kv = {
		// 		duration: duration
		// 	}

		// 	hTreant.AddNewModifier( this.GetCaster(), this, "modifier_furion_summon_ts", kv )
        // }
		 GameRules.SendCustomMessage("zalupa bez dereva", 1 , this.GetCaster().GetPlayerOwnerID())

		//print(`[DEBUG] Created unit: ${hTreant ? hTreant.GetName() : "NULL"}`);
        return
    }

	let nTreantsToSpawn = math.min( max_treants, nTreeCount )
	while (nTreantsToSpawn > 0)
    {
		Msg("[DEBUG] Trying to create: treants_f from tree");

		let hTreant = CreateUnitByName( "treants_f", vTargetPosition, true, this.GetCaster(), this.GetCaster().GetOwner(), this.GetCaster().GetTeamNumber() )
		print(`[DEBUG] Trying to create: treants_f from tree`);
		GameRules.SendCustomMessage("zalupa s derevom", 1 , this.GetCaster().GetPlayerOwnerID())
		//print(`[DEBUG] Created unit: ${hTreant ? hTreant.GetName() : "NULL"}`);
		if (hTreant != undefined){
			hTreant.SetControllableByPlayer( this.GetCaster().GetPlayerOwnerID(), false )
			hTreant.SetOwner( this.GetCaster() )

			let kv = {
				duration: duration
			}

			hTreant.AddNewModifier( this.GetCaster(), this, "modifier_furion_summon_ts", kv )
        }

		nTreantsToSpawn = nTreantsToSpawn - 1
    }

	EmitSoundOnLocationWithCaster( vTargetPosition, this.GetAudioSummon(), this.GetCaster() )

    }
}
