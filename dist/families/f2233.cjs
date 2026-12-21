const {createElement}=require("react");
const {LinearCommunicationMessageCircle}=require("../icons/LinearCommunicationMessageCircle.cjs");
const styles={linear:LinearCommunicationMessageCircle};
function MessageCircle({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MessageCircle=MessageCircle;
