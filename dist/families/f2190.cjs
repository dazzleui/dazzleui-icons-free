const {createElement}=require("react");
const {LinearCommunicationMailOpenArrowDown}=require("../icons/LinearCommunicationMailOpenArrowDown.cjs");
const styles={linear:LinearCommunicationMailOpenArrowDown};
function MailOpenArrowDown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MailOpenArrowDown=MailOpenArrowDown;
