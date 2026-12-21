const {createElement}=require("react");
const {LinearCommunicationMailOpenMinus}=require("../icons/LinearCommunicationMailOpenMinus.cjs");
const styles={linear:LinearCommunicationMailOpenMinus};
function MailOpenMinus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MailOpenMinus=MailOpenMinus;
