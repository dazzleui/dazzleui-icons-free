const {createElement}=require("react");
const {LinearCommunicationMailPlus}=require("../icons/LinearCommunicationMailPlus.cjs");
const styles={linear:LinearCommunicationMailPlus};
function MailPlus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MailPlus=MailPlus;
