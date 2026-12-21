const {createElement}=require("react");
const {LinearCommunicationPhoneMissed}=require("../icons/LinearCommunicationPhoneMissed.cjs");
const styles={linear:LinearCommunicationPhoneMissed};
function PhoneMissed({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PhoneMissed=PhoneMissed;
