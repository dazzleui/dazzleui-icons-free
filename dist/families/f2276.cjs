const {createElement}=require("react");
const {LinearCommunicationPhonePlusAlt}=require("../icons/LinearCommunicationPhonePlusAlt.cjs");
const styles={linear:LinearCommunicationPhonePlusAlt};
function PhonePlusAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PhonePlusAlt=PhonePlusAlt;
