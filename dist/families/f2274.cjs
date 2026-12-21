const {createElement}=require("react");
const {LinearCommunicationPhonePauseAlt}=require("../icons/LinearCommunicationPhonePauseAlt.cjs");
const styles={linear:LinearCommunicationPhonePauseAlt};
function PhonePauseAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PhonePauseAlt=PhonePauseAlt;
