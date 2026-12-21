const {createElement}=require("react");
const {LinearCommunicationMessageSquarePencil}=require("../icons/LinearCommunicationMessageSquarePencil.cjs");
const styles={linear:LinearCommunicationMessageSquarePencil};
function MessageSquarePencil({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MessageSquarePencil=MessageSquarePencil;
