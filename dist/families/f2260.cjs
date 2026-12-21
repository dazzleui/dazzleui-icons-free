const {createElement}=require("react");
const {LinearCommunicationPhoneBlockAlt}=require("../icons/LinearCommunicationPhoneBlockAlt.cjs");
const styles={linear:LinearCommunicationPhoneBlockAlt};
function PhoneBlockAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PhoneBlockAlt=PhoneBlockAlt;
