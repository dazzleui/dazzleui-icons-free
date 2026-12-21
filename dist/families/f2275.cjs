const {createElement}=require("react");
const {LinearCommunicationPhonePause}=require("../icons/LinearCommunicationPhonePause.cjs");
const styles={linear:LinearCommunicationPhonePause};
function PhonePause({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PhonePause=PhonePause;
