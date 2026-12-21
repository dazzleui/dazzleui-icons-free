const {createElement}=require("react");
const {LinearCommunicationMailOpenExclamation}=require("../icons/LinearCommunicationMailOpenExclamation.cjs");
const styles={linear:LinearCommunicationMailOpenExclamation};
function MailOpenExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MailOpenExclamation=MailOpenExclamation;
