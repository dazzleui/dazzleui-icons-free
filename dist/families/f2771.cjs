const {createElement}=require("react");
const {LinearFilmVideoFlute}=require("../icons/LinearFilmVideoFlute.cjs");
const styles={linear:LinearFilmVideoFlute};
function Flute({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Flute=Flute;
