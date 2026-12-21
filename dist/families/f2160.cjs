const {createElement}=require("react");
const {LinearCommunicationInboxArrowDown}=require("../icons/LinearCommunicationInboxArrowDown.cjs");
const styles={linear:LinearCommunicationInboxArrowDown};
function InboxArrowDown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.InboxArrowDown=InboxArrowDown;
