const {createElement}=require("react");
const {LinearCommunicationMessageSquare}=require("../icons/LinearCommunicationMessageSquare.cjs");
const styles={linear:LinearCommunicationMessageSquare};
function MessageSquare({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MessageSquare=MessageSquare;
