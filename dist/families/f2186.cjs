const {createElement}=require("react");
const {LinearCommunicationMailMinus}=require("../icons/LinearCommunicationMailMinus.cjs");
const styles={linear:LinearCommunicationMailMinus};
function MailMinus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MailMinus=MailMinus;
