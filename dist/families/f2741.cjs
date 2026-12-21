const {createElement}=require("react");
const {LinearFilmVideoAudioDescriptionSlasg}=require("../icons/LinearFilmVideoAudioDescriptionSlasg.cjs");
const styles={linear:LinearFilmVideoAudioDescriptionSlasg};
function AudioDescriptionSlasg({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.AudioDescriptionSlasg=AudioDescriptionSlasg;
