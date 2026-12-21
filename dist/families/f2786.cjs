const {createElement}=require("react");
const {LinearFilmVideoSpeakerAlt}=require("../icons/LinearFilmVideoSpeakerAlt.cjs");
const styles={linear:LinearFilmVideoSpeakerAlt};
function SpeakerAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SpeakerAlt=SpeakerAlt;
