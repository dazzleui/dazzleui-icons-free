const {createElement}=require("react");
const {LinearFilmVideoSpeakerAlt1}=require("../icons/LinearFilmVideoSpeakerAlt1.cjs");
const styles={linear:LinearFilmVideoSpeakerAlt1};
function SpeakerAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SpeakerAlt1=SpeakerAlt1;
