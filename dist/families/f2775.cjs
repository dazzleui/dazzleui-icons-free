const {createElement}=require("react");
const {LinearFilmVideoMp3Player}=require("../icons/LinearFilmVideoMp3Player.cjs");
const styles={linear:LinearFilmVideoMp3Player};
function Mp3Player({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Mp3Player=Mp3Player;
