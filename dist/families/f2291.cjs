const {createElement}=require("react");
const {LinearCommunicationVoicemail}=require("../icons/LinearCommunicationVoicemail.cjs");
const styles={linear:LinearCommunicationVoicemail};
function Voicemail({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Voicemail=Voicemail;
