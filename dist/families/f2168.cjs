const {createElement}=require("react");
const {LinearCommunicationInboxMinus}=require("../icons/LinearCommunicationInboxMinus.cjs");
const styles={linear:LinearCommunicationInboxMinus};
function InboxMinus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.InboxMinus=InboxMinus;
