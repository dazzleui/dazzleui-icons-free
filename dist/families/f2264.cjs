const {createElement}=require("react");
const {LinearCommunicationPhoneFlipAlt}=require("../icons/LinearCommunicationPhoneFlipAlt.cjs");
const styles={linear:LinearCommunicationPhoneFlipAlt};
function PhoneFlipAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PhoneFlipAlt=PhoneFlipAlt;
