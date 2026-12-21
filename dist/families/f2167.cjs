const {createElement}=require("react");
const {LinearCommunicationInboxInformation}=require("../icons/LinearCommunicationInboxInformation.cjs");
const styles={linear:LinearCommunicationInboxInformation};
function InboxInformation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.InboxInformation=InboxInformation;
