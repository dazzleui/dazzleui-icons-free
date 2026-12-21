const {createElement}=require("react");
const {LinearCommunicationPhoneMissedAlt}=require("../icons/LinearCommunicationPhoneMissedAlt.cjs");
const styles={linear:LinearCommunicationPhoneMissedAlt};
function PhoneMissedAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PhoneMissedAlt=PhoneMissedAlt;
