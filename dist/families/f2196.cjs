const {createElement}=require("react");
const {LinearCommunicationMailOpenPlus}=require("../icons/LinearCommunicationMailOpenPlus.cjs");
const styles={linear:LinearCommunicationMailOpenPlus};
function MailOpenPlus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MailOpenPlus=MailOpenPlus;
