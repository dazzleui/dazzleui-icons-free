const {createElement}=require("react");
const {LinearCommunicationMailOpenArrowUp}=require("../icons/LinearCommunicationMailOpenArrowUp.cjs");
const styles={linear:LinearCommunicationMailOpenArrowUp};
function MailOpenArrowUp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MailOpenArrowUp=MailOpenArrowUp;
