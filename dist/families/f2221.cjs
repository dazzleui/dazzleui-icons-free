const {createElement}=require("react");
const {LinearCommunicationMessageCircleLines}=require("../icons/LinearCommunicationMessageCircleLines.cjs");
const styles={linear:LinearCommunicationMessageCircleLines};
function MessageCircleLines({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MessageCircleLines=MessageCircleLines;
